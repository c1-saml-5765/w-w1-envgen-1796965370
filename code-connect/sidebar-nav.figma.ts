// url=<QBDS_SIDEBAR_NAV>
// source=src/components/ui/sidebar-nav.tsx
// component=SidebarNavRail
import figma from 'figma';

const instance = figma.selectedInstance;

const size = instance.getEnum('size', {
  reg: 'default',
  lg: 'lg',
});

const navSlot = instance.getSlot('navItemsSlot');
const navConnected = navSlot?.connectedInstances ?? [];
const navItems =
  navConnected.length > 0
    ? navConnected.map(n => n.executeTemplate().example).flat()
    : figma.properties.children(['.Sidebar/MenuItem']);

const utilSlot = instance.getSlot('utilitySlot');
const utilConnected = utilSlot?.connectedInstances ?? [];
const utilityItems =
  utilConnected.length > 0
    ? utilConnected.map(n => n.executeTemplate().example).flat()
    : figma.properties.children(['.Sidebar/UtilityItem']);

const avatarInSlot = utilConnected.some(
  n => n.type === 'INSTANCE' && n.name === 'Avatar',
);
const avatarNode = avatarInSlot
  ? null
  : instance.findInstance('Avatar', { traverseInstances: true });

let avatar: figma.ResultSection[] = [];

if (
  avatarNode &&
  avatarNode.type === 'INSTANCE' &&
  avatarNode.hasCodeConnect()
) {
  avatar = avatarNode.executeTemplate().example;
}

export default {
  example: figma.code`
    <SidebarProvider layout="nav" size="${size}">
      <SidebarNav>
        <SidebarNavRail>
          <SidebarHeader>
            <SidebarMenu>
              ${figma.helpers.react.renderChildren(navItems)}
            </SidebarMenu>
          </SidebarHeader>
          <SidebarFooter>
            <SidebarMenu className="items-center gap-4">
              ${figma.helpers.react.renderChildren(utilityItems)}
            </SidebarMenu>
            ${avatar.length ? figma.code`<div className="flex justify-center">${avatar}</div>` : figma.code``}
          </SidebarFooter>
        </SidebarNavRail>
      </SidebarNav>
    </SidebarProvider>
  `,
  imports: [
    'import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"',
    'import { SidebarFooter, SidebarHeader, SidebarMenu, SidebarNav, SidebarNavRail, SidebarProvider } from "@/components/ui/sidebar"',
  ],
  id: 'sidebar-nav',
  metadata: { nestable: true },
};
