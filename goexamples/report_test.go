package goexamples

import "testing"

func TestClamp(t *testing.T) {
    for _, tc := range []struct{ input, expected int }{{-1, 0}, {5, 5}, {20, 10}} {
        if got := Clamp(tc.input, 0, 10); got != tc.expected {
            t.Errorf("Clamp(%d) = %d, want %d", tc.input, got, tc.expected)
        }
    }
}

func TestFormatCount(t *testing.T) {
    if got := FormatCount(12); got != "12" {
        t.Errorf("got %q, want 12", got)
    }
}
