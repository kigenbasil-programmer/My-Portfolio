import java.util.LinkedList;
import java.util.Queue;
import java.util.Scanner;

public class SimpleQueue {
    public static void main(String[] args) {
        Queue<Integer> queue = new LinkedList<>();
        Scanner sc = new Scanner(System.in);
        int choice;

        System.out.println("===== Simple Queue Program =====\n");

        while (true) {
            System.out.println("\n--- Menu ---");
            System.out.println("1. Add element");
            System.out.println("2. Remove element");
            System.out.println("3. View front");
            System.out.println("4. Display all");
            System.out.println("5. Check size");
            System.out.println("6. Exit");
            System.out.print("Enter choice: ");
            choice = sc.nextInt();

            switch (choice) {
                case 1:
                    System.out.print("Enter number: ");
                    int num = sc.nextInt();
                    queue.add(num);
                    System.out.println("Added: " + num);
                    break;

                case 2:
                    if (queue.isEmpty()) {
                        System.out.println("Queue is empty!");
                    } else {
                        System.out.println("Removed: " + queue.remove());
                    }
                    break;

                case 3:
                    if (queue.isEmpty()) {
                        System.out.println("Queue is empty!");
                    } else {
                        System.out.println("Front element: " + queue.peek());
                    }
                    break;

                case 4:
                    if (queue.isEmpty()) {
                        System.out.println("Queue is empty!");
                    } else {
                        System.out.println("Queue: " + queue);
                    }
                    break;

                case 5:
                    System.out.println("Queue size: " + queue.size());
                    break;

                case 6:
                    System.out.println("Goodbye!");
                    sc.close();
                    return;

                default:
                    System.out.println("Invalid choice!");
            }
        }
    }
}