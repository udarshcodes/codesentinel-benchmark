package goexamples

import (
    "fmt"
    "io"
    "os"
)

func Clamp(n, low, high int) int {
    // Ensure low is not greater than high; swap if necessary.
    if low > high {
        low, high = high, low
    }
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
    return string(data), err
}

func FormatCount(count int) string {
    return fmt.Sprintf("%d", count)
}

func staleHelper() int {
    return 1
}
