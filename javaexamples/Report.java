import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public final class Report {
    private Report() {}

    public static String readFirstLine(String path) throws IOException {
        try (FileReader fr = new FileReader(path); BufferedReader reader = new BufferedReader(fr)) {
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
