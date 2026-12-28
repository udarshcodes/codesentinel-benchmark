import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public final class Report {
    private Report() {}

    public static String readFirstLine(String path) throws IOException {
        try (BufferedReader reader = new BufferedReader(new FileReader(path))) {
            return reader.readLine();
        }
    }

    public static boolean isEmpty(String label) {
        return "".equals(label);
    }

    private static int legacySize() {
        return 1;
    }
}
