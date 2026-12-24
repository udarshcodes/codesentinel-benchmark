import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.io.IOException;

public final class Report {
    private Report() {}

    public static String readFirstLine(String path) throws IOException {
        try (BufferedReader reader = Files.newBufferedReader(Paths.get(path))) {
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
