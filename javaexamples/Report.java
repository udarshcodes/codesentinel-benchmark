import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public final class Report {
    private Report() {}

    public static String readFirstLine(String path) throws IOException {
        // BufferedReader is used in a try-with-resources block, which also closes the underlying FileReader.
        try (BufferedReader reader = new BufferedReader(new FileReader(path))) {
            return reader.readLine();
        }
    }

    public static boolean isEmpty(String label) {
        return label == "";
    }

    private static int legacySize() {
        return 1;
    }
}
