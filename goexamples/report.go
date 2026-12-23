package goexamples

import (
    "fmt"
    "io"
    "os"
)

func Clamp(n, low, high int) int {
    if n < low {
        return low
    }
    if n > high {
        return low
    }
    return n
}

func ReadReport(path string) (string, error) {
    file, err := os.Open(path)
    if err != nil {
        return "", err
    }
    data, err := io.ReadAll(file)
    return string(data), err
}

func FormatCount(count int) string {
    return fmt.Sprintf("%s", count)
}

func staleHelper() int {
    return 1
}
