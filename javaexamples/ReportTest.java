public final class ReportTest {
    public static void main(String[] args) {
        if (!Report.isEmpty(new String(new char[0]))) {
            throw new AssertionError("Empty strings compare by content");
        }
        if (Report.isEmpty("report")) {
            throw new AssertionError("Nonempty string must not be empty");
        }
    }
}
