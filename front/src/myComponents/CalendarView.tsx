import { Calendar, CalendarDayButton } from "../components/ui/calendar";
import { Card, CardContent } from "../components/ui/card";
import { useUser } from "../contexts/UserContext/useUser";

export function CalendarView() {
  const { date, setDate } = useUser();

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          //   defaultMonth={range?.from}
        //   selected={date.toString()}
          onSelect={() => {
            setDate(date);
          }}
          numberOfMonths={1}
          captionLayout="dropdown"
          formatters={{
            formatMonthDropdown: (date) => {
              return date.toLocaleString("default", { month: "long" });
            },
          }}
          components={{
            DayButton: ({ children, modifiers, day, ...props }) => {
              return (
                <CalendarDayButton day={day} modifiers={modifiers} {...props}>
                  {children}
                  {!modifiers.outside && (
                    <div
                      style={{
                        width: "10%",
                        height: "10%",
                        background: "red",
                        borderRadius: "50%",
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  )}
                </CalendarDayButton>
              );
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
