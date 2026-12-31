import { Button } from "@src/components/base/Button";
import { DatePicker, DatePickerRootProps, Popover, useControllableState } from "@timeless-ui/react";
import clsx from "clsx";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

interface DatePickerInputProps extends Omit<DatePickerRootProps, "children"> {}
const DatePickerInput = (props: DatePickerInputProps) => {
  const { value, defaultValue, onValueChange, ...pickerProps } = props;
  const [date, setDate] = useControllableState({
    value,
    defaultValue: defaultValue ?? new Date(),
    onChange: onValueChange,
  });
  return (
    <Popover.Root placement="bottom-start">
      <Popover.Trigger
        className="pressable flex h-12 w-full max-w-[220px] cursor-pointer items-center justify-between gap-3 rounded-md border border-control-line bg-control-white px-4 text-[14px] text-text-main outline-none [--press-scale:0.98] hover:border-icon-disabled data-[state=open]:border-control-main"
      >
        <span className="tabular-nums">{format(date, "yyyy.MM.dd")}</span>
        <CalendarDays size={20} strokeWidth={1.5} className="text-icon-info" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.View className="z-[60]">
          <Popover.Content className="shadow-16 mt-2 origin-top-left rounded-xl bg-bg-white p-4 ease-[cubic-bezier(0.34,1.4,0.64,1)]">
            <DatePicker.Root
              {...pickerProps}
              value={date}
              onValueChange={(newDate) => {
                setDate(newDate);
              }}
              locale={ko}
            >
              <div className="mb-3 flex items-center justify-between pl-2">
                <div className="text-[16px] font-semibold text-text-main tabular-nums">
                  <DatePicker.Year />.
                  <DatePicker.Month />
                </div>
                <div className="flex">
                  <Button asChild className="flex h-8 w-8 items-center justify-center rounded-full text-icon-sub hover:bg-bg-regular">
                    <DatePicker.Prev aria-label="이전 달">
                      <ChevronLeft size={16} />
                    </DatePicker.Prev>
                  </Button>
                  <Button asChild className="flex h-8 w-8 items-center justify-center rounded-full text-icon-sub hover:bg-bg-regular">
                    <DatePicker.Next aria-label="다음 달">
                      <ChevronRight size={16} />
                    </DatePicker.Next>
                  </Button>
                </div>
              </div>
              <DatePicker.Calendar>
                <DatePicker.Header className="text-caption-2 mb-1 grid grid-cols-7 text-center text-text-info">
                  {(weekdays) =>
                    weekdays.map((day) => (
                      <div key={day.day} className="flex h-8 items-center justify-center">
                        {day.day}
                      </div>
                    ))
                  }
                </DatePicker.Header>
                <DatePicker.Content className="grid grid-cols-7 gap-1 text-center text-[14px]">
                  {(data) =>
                    data.map((day) => (
                      <DatePicker.DateTrigger
                        key={`${day.dayIndex}-${day.date}`}
                        data={day}
                        className={clsx("pressable h-9 w-9 rounded-full text-text-main tabular-nums [--press-scale:0.85]", {
                          "cursor-pointer hover:bg-bg-regular data-[selected=true]:bg-control-main data-[selected=true]:font-semibold data-[selected=true]:text-text-white":
                            day.isCurrentMonth,
                        })}
                      >
                        <DatePicker.Date data={day} className="data-[current-month=false]:invisible" />
                      </DatePicker.DateTrigger>
                    ))
                  }
                </DatePicker.Content>
              </DatePicker.Calendar>
            </DatePicker.Root>
          </Popover.Content>
        </Popover.View>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default DatePickerInput;
