import { useState } from "react";
import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import { tokens } from "../../theme";

const Item = ({ title, to, icon, selected, setSelected }) => {
  return (
    <MenuItem
      active={selected === title}
      onClick={() => setSelected(title)}
      icon={icon}
      component={<Link to={to} />}
    >
      <Typography>{title}</Typography>
    </MenuItem>
  );
};

const MySidebar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");

  // Dynamic colors for light/dark mode
  const hoverBg =
    theme.palette.mode === "dark" ? colors.primary[500] : "#e3f2fd";
  const activeBg =
    theme.palette.mode === "dark" ? colors.primary[600] : "#bbdefb";
  const textColor = theme.palette.mode === "dark" ? "#e0e0e0" : "#1a1a1a";
  const inactiveText =
    theme.palette.mode === "dark" ? colors.grey[400] : colors.grey[600];

  return (
    <Box sx={{ height: "100vh", position: "sticky", top: 0 }}>
      <Sidebar
        collapsed={isCollapsed}
        backgroundColor={colors.primary[400]}
        rootStyles={{ border: "none" }}
      >
        <Menu
          menuItemStyles={{
            button: ({ active }) => ({
              borderRadius: "12px",
              margin: "6px 12px",
              padding: "10px 16px",
              color: active ? textColor : inactiveText,
              backgroundColor: active ? activeBg : "transparent",
              transition: "all 0.2s ease",

              // Hover only for real menu items
              "&:hover": {
                backgroundColor: hoverBg,
                color: textColor,
                fontWeight: "600",
              },
            }),
          }}
        >
          {/* HEADER: Only the hamburger button hovers */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlinedIcon /> : undefined}
            style={{
              margin: "20px 0 40px 0",
              padding: 0,
              backgroundColor: "transparent",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              px={2}
              sx={{ width: "100%" }}
            >
              {/* Title - NO HOVER */}
              {!isCollapsed && (
                <Typography
                  variant="h3"
                  fontWeight="bold"
                  color={textColor}
                  sx={{ userSelect: "none" }}
                >
                  SMART X
                </Typography>
              )}

              {/* Only this button gets hover effect */}
              <IconButton
                sx={{
                  color: textColor,
                  borderRadius: "8px",
                  padding: "8px",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    backgroundColor: hoverBg,
                    transform: "scale(1.1)",
                  },
                }}
              >
                <MenuOutlinedIcon />
              </IconButton>
            </Box>
          </MenuItem>

          {/* USER PROFILE */}
          {!isCollapsed && (
            <Box textAlign="center" mb="30px" px={2}>
              <img
                alt="profile"
                width="90px"
                height="90px"
                src="/assets/profile.jpg"
                style={{
                  borderRadius: "50%",
                  border: `4px solid ${colors.greenAccent[500]}`,
                  objectFit: "cover",
                }}
              />
              <Typography
                variant="h4"
                color={textColor}
                fontWeight="bold"
                mt="15px"
              >
                Ei Phyu Sin Mg
              </Typography>
              <Typography variant="h6" color={colors.greenAccent[500]}>
                VP Fancy Admin
              </Typography>
            </Box>
          )}

          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item
              title="Dashboard"
              to="/"
              icon={<HomeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            <Typography
              variant="h6"
              color={inactiveText}
              sx={{ m: "20px 0 8px 24px", opacity: 0.8 }}
            >
              Data
            </Typography>
            <Item
              title="Manage Team"
              to="/team"
              icon={<PeopleOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Contacts Information"
              to="/contacts"
              icon={<ContactsOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Invoices Balances"
              to="/invoices"
              icon={<ReceiptOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            <Typography
              variant="h6"
              color={inactiveText}
              sx={{ m: "20px 0 8px 24px", opacity: 0.8 }}
            >
              Pages
            </Typography>
            <Item
              title="Profile Form"
              to="/form"
              icon={<PersonOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Calendar"
              to="/calendar"
              icon={<CalendarTodayOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="FAQ Page"
              to="/faq"
              icon={<HelpOutlineOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            <Typography
              variant="h6"
              color={inactiveText}
              sx={{ m: "20px 0 8px 24px", opacity: 0.8 }}
            >
              Charts
            </Typography>
            <Item
              title="Bar Chart"
              to="/bar"
              icon={<BarChartOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Pie Chart"
              to="/pie"
              icon={<PieChartOutlineOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Line Chart"
              to="/line"
              icon={<TimelineOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Geography Chart"
              to="/geography"
              icon={<MapOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
          </Box>
        </Menu>
      </Sidebar>
    </Box>
  );
};

export default MySidebar;
