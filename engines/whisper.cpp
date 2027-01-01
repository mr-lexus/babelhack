// A private pipe keeps local audio and the model loader off the network.
// Frames: little-endian byte length, two ASCII language bytes, mono PCM16 LE.
// Responses: little-endian byte length and UTF-8 text. Empty frame signals ready.
#include <whisper.h>
#include <cstdint>
#include <cstdio>
#include <string>
#include <vector>
#ifdef _WIN32
#include <fcntl.h>
#include <io.h>
#include <windows.h>
#include <shellapi.h>
#endif

static bool reply(const std::string &text) {
    const auto n = static_cast<uint32_t>(text.size());
    return std::fwrite(&n, 1, 4, stdout) == 4 &&
           std::fwrite(text.data(), 1, n, stdout) == n && std::fflush(stdout) == 0;
}

static int listen_for_speech(whisper_context *ctx) {
    if (!reply("")) return 1;
    uint32_t bytes;
    while (std::fread(&bytes, 1, 4, stdin) == 4) {
        char language[3] = {};
        if (bytes == 0 || bytes % 2 || bytes > 32 * 1024 * 30 ||
            std::fread(language, 1, 2, stdin) != 2 || whisper_lang_id(language) < 0) return 2;
        std::vector<int16_t> pcm(bytes / 2);
        if (std::fread(pcm.data(), 1, bytes, stdin) != bytes) return 2;
        std::vector<float> samples(pcm.size());
        for (size_t i = 0; i < pcm.size(); ++i) samples[i] = pcm[i] / 32768.0f;
        auto params = whisper_full_default_params(WHISPER_SAMPLING_GREEDY);
        params.language = language;
        params.no_context = true;
        params.print_realtime = params.print_progress = params.print_timestamps = false;
        params.no_timestamps = true;
        if (whisper_full(ctx, params, samples.data(), static_cast<int>(samples.size()))) return 3;
        std::string text;
        for (int i = 0; i < whisper_full_n_segments(ctx); ++i)
            text += whisper_full_get_segment_text(ctx, i);
        if (!reply(text)) return 4;
    }
    return 0;
}

int main(int argc, char **argv) {
    if (argc != 3) return 1;
    std::string model(argv[1]);
#ifdef _WIN32
    _setmode(_fileno(stdin), _O_BINARY);
    _setmode(_fileno(stdout), _O_BINARY);
    // whisper.cpp reads UTF-8 filenames, including non-Latin Windows profiles.
    int count = 0;
    auto args = CommandLineToArgvW(GetCommandLineW(), &count);
    if (!args || count != 3) return 1;
    const int size = WideCharToMultiByte(CP_UTF8, 0, args[1], -1, nullptr, 0, nullptr, nullptr);
    if (!size) return 1;
    model.resize(size);
    WideCharToMultiByte(CP_UTF8, 0, args[1], -1, model.data(), size, nullptr, nullptr);
    LocalFree(args);
#endif
    auto options = whisper_context_default_params();
    options.use_gpu = std::string(argv[2]) == "gpu";
    auto ctx = whisper_init_from_file_with_params(model.c_str(), options);
    if (!ctx) return 1;
    const int result = listen_for_speech(ctx);
    whisper_free(ctx);
    return result;
}
