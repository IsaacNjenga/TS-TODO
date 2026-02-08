import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../components/ui/sheet";
import type { ToDo } from "../types/ToDo";
import ToDoForm from "./ToDoForm";

interface Props {
  readonly onAdd: (todo: Omit<ToDo, "_id" | "createdAt">) => void; //simply passing the function
  isOpen?: boolean;
  toggleSheet: () => void;
}

export function DrawerForm({ onAdd, isOpen, toggleSheet }: Props) {
  return (
    <Sheet open={isOpen} onOpenChange={toggleSheet}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add to-do item</SheetTitle>
          <SheetDescription>
            Add to your list. Click + or press 'Enter' when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <ToDoForm onAdd={onAdd} toggleSheet={toggleSheet} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
