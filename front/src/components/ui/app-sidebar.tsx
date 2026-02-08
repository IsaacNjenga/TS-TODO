import { CalendarFold } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "./sidebar";
import { useAuth } from "../../contexts/AuthContext/useAuth";
import { useUser } from "../../contexts/UserContext/useUser";

const now = Date.now();
const daysThisWeek = [];

for (let i = 0; i < 10; i++) {
  daysThisWeek.push(new Date(now - i * 24 * 60 * 60 * 1000).toDateString());
}

const datesForBar = [...new Set(daysThisWeek)];
const todayString = new Date(now).toDateString();
const yesterdayString = new Date(now - 24 * 60 * 60 * 1000).toDateString();

export function AppSidebar() {
  const { user } = useAuth();
  const { setDate } = useUser();

  // Menu items.
  const items = [
    {
      title: `Today` + " " + "(" + todayString + ")",
      newDate: todayString,
    },
    {
      title: `Yesterday` + " " + "(" + yesterdayString + ")",
      newDate: yesterdayString,
    },
    ...datesForBar
      .filter((date) => date !== todayString && date !== yesterdayString)
      .map((date) => ({
        title: date,
        newDate: date,
      })),
  ];

  return (
    <Sidebar className="text-white border-none">
      <SidebarContent className="bg-black/95 backdrop-blur-md">
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">
            <div
              style={{
                display: "flex",
                gap:10,
                justifyContent: "space-between",
                alignContent: "center",
                alignItems: "center",
              }}
            >
              <div>{user?.name}'s To-Do List</div>
              <div>
                <SidebarTrigger />
              </div>
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="hover:bg-white/10 active:bg-white/20 transition-colors py-6 px-4"
                    onClick={() => setDate(item?.newDate)}
                  >
                    <p className="flex items-center gap-3">
                      <CalendarFold className="h-4 w-4 text-blue-400" />
                      <span className="font-medium">{item.title}</span>
                    </p>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
