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
        return high
    }
    return n
}

func ReadReport(path string) (string, error) {
    file, err := os.Open(path)
    if err != nil {
        return "", err
    }
    defer file.Close()
    data, err := io.ReadAll(file)
    if err != nil {
        return "", err
    }
    return string(data), nil
}

func FormatCount(count int) string {
    return fmt.Sprintf("%d", count)
}

func staleHelper() int {
    return 1
}
