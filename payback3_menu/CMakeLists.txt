cmake_minimum_required(VERSION 3.22)
project(p3menu LANGUAGES C CXX)

if(NOT ANDROID)
    message(FATAL_ERROR
        "Configure with the Android NDK toolchain, for example:\n"
        "  cmake -S . -B build -G Ninja -DCMAKE_TOOLCHAIN_FILE=$ANDROID_NDK/build/cmake/android.toolchain.cmake "
        "-DANDROID_ABI=arm64-v8a -DANDROID_PLATFORM=android-24 -DANDROID_STL=c++_static -DCMAKE_BUILD_TYPE=Release")
endif()
if(NOT ANDROID_ABI STREQUAL "arm64-v8a")
    message(FATAL_ERROR "p3menu targets arm64-v8a only (got ${ANDROID_ABI})")
endif()

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Dependencies. Tags are pinned; the commit each tag pointed to when this was written
# is noted so a moved tag can be detected (git -C _deps/<name>-src rev-parse HEAD).
include(FetchContent)
FetchContent_Declare(imgui
    GIT_REPOSITORY https://github.com/ocornut/imgui.git
    GIT_TAG        v1.93.1   # 1ddd7ee13d12cf2663ca175141e38398fab39711
    GIT_SHALLOW    TRUE)
FetchContent_Declare(nlohmann_json
    GIT_REPOSITORY https://github.com/nlohmann/json.git
    GIT_TAG        v3.12.0   # 55f93686c01528224f448c19128836e7df245f72
    GIT_SHALLOW    TRUE
    SOURCE_SUBDIR  do-not-add-subdirectory)
FetchContent_Declare(stb
    GIT_REPOSITORY https://github.com/nothings/stb.git
    GIT_TAG        21866938dc8288aec83f31bb02e655a0d3847cd7)
FetchContent_MakeAvailable(imgui nlohmann_json stb)

# config/config.json is embedded so the menu can write a template on first start.
set_property(DIRECTORY APPEND PROPERTY CMAKE_CONFIGURE_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/config/config.json)
file(READ ${CMAKE_CURRENT_SOURCE_DIR}/config/config.json P3_CONFIG_TEMPLATE)
configure_file(src/config_template.h.in ${CMAKE_CURRENT_BINARY_DIR}/generated/config_template.h @ONLY)

add_library(p3menu SHARED
    src/main.cpp
    src/app.cpp
    src/menu.cpp
    src/overlay.cpp
    src/input.cpp
    src/game.cpp
    src/resolver.cpp
    src/config.cpp
    src/catalog.cpp
    src/textures.cpp
    src/image_util.cpp
    src/got_hook.cpp
    src/elf_module.cpp
    src/memory.cpp
    src/pattern.cpp
    src/arm64.cpp
    src/files.cpp
    src/log.cpp
    ${imgui_SOURCE_DIR}/imgui.cpp
    ${imgui_SOURCE_DIR}/imgui_draw.cpp
    ${imgui_SOURCE_DIR}/imgui_tables.cpp
    ${imgui_SOURCE_DIR}/imgui_widgets.cpp
    ${imgui_SOURCE_DIR}/backends/imgui_impl_opengl3.cpp)

target_include_directories(p3menu PRIVATE
    src
    ${CMAKE_CURRENT_BINARY_DIR}/generated
    ${imgui_SOURCE_DIR}
    ${nlohmann_json_SOURCE_DIR}/include
    ${stb_SOURCE_DIR})

target_compile_definitions(p3menu PRIVATE IMGUI_IMPL_OPENGL_ES3)

target_compile_options(p3menu PRIVATE
    -fvisibility=hidden
    -fvisibility-inlines-hidden
    -ffunction-sections
    -fdata-sections
    $<$<COMPILE_LANGUAGE:CXX>:-Wall -Wextra -Wno-unused-parameter -Wno-missing-field-initializers>)

target_link_options(p3menu PRIVATE
    -Wl,--gc-sections
    -Wl,--exclude-libs,ALL
    -Wl,-z,max-page-size=16384
    -Wl,--build-id=sha1)

target_link_libraries(p3menu PRIVATE log EGL GLESv3 android)
