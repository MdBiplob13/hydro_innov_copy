"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { ChevronRight, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AppSidebar() {
  const router = useRouter();

  const handleLogout = () => {
    // Remove any authentication tokens
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("lang");
    // Redirect to login
    router.push("/login");
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href={"/"}>
          <abbr title="Home">
            <Image
              src={"/images/logo-b.png"}
              alt="hydro-innov"
              width={120}
              height={100}
              priority
            />
          </abbr>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Pages</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* collapsible content pages start */}
              <Collapsible className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      Content Pages{" "}
                      <ChevronRight className="ml-auto group-data-[state=open]/collapsible:rotate-90 transition-transform duration-300 ease-in-out" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/water"}>
                        <SidebarMenuSubButton>Water</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/solarpanels"}>
                        <SidebarMenuSubButton>
                          Solar Panels
                        </SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/hvac"}>
                        <SidebarMenuSubButton>HVAC</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              {/* collapsible content pages end */}
              
              {/* collapsible content pages polish start */}
              <Collapsible className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      Content Pages Polish{" "}
                      <ChevronRight className="ml-auto group-data-[state=open]/collapsible:rotate-90 transition-transform duration-300 ease-in-out" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/waterpol"}>
                        <SidebarMenuSubButton>Water</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/solarpanelspol"}>
                        <SidebarMenuSubButton>
                          Solar Panels
                        </SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/hvacpol"}>
                        <SidebarMenuSubButton>HVAC</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              {/* collapsible content pages polish end */}
              
              {/* collapsible product pages start */}
              <Collapsible className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      Product Pages{" "}
                      <ChevronRight className="ml-auto group-data-[state=open]/collapsible:rotate-90 transition-transform duration-300 ease-in-out" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/water-products"}>
                        <SidebarMenuSubButton>Water</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/solar-panels-products"}>
                        <SidebarMenuSubButton>
                          Solar Panels
                        </SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/hvac-products"}>
                        <SidebarMenuSubButton>HVAC</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              {/* collapsible product pages end */}
              
              {/* collapsible product pages polish start */}
              <Collapsible className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      Product Pages Polish{" "}
                      <ChevronRight className="ml-auto group-data-[state=open]/collapsible:rotate-90 transition-transform duration-300 ease-in-out" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/water-products-pol"}>
                        <SidebarMenuSubButton>Water</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/solar-panels-products-pol"}>
                        <SidebarMenuSubButton>
                          Solar Panels
                        </SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <Link href={"/dashboard/hvac-products-pol"}>
                        <SidebarMenuSubButton>HVAC</SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              {/* collapsible product pages polish end */}
              
              <SidebarMenuItem>
                <Link href={"/dashboard"}>
                  <SidebarMenuButton>Orders</SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              
              <SidebarMenuItem>
                <Link href={"/dashboard/consultations"}>
                  <SidebarMenuButton>Consultations</SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 p-2 text-sm hover:bg-gray-100 rounded transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}