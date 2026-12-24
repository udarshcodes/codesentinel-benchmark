package goexamples

import (
    "fmt"
    "io"
    "os"
    "strings"
)

func Clamp(n, low, high int) int {
    if low > high {
        panic("Clamp: low bound greater than high bound")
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

 // FormatCount formats a count into a human‑readable string.
 // - 0 returns "0"
 // - values < 1,000 return the number as is (e.g., "12")
 // - values >= 1,000 and < 1,000,000 are expressed in thousands with one decimal if needed (e.g., 1500 → "1.5k", 2000 → "2k")
 // - values >= 1,000,000 are expressed in millions similarly (e.g., 1500000 → "1.5M")
func FormatCount(count int) string {
    if count == 0 {
        return "0"
    }
    if count < 1000 {
        return fmt.Sprintf("%d", count)
    }
    if count < 1000000 {
        v := float64(count) / 1000.0
        s := fmt.Sprintf("%.1fk", v)
        s = strings.TrimSuffix(s, ".0k")
        return s
    }
    v := float64(count) / 1000000.0
    s := fmt.Sprintf("%.1fM", v)
    s = strings.TrimSuffix(s, ".0M")
    return s
}

func staleHelper() int {
    return 1
}
