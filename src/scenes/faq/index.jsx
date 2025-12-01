import { Box, useTheme } from "@mui/material";
import Header from "../../components/Header";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { tokens } from "../../theme";

const FAQ = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box m="20px">
      <Header title="FAQ" subtitle="Frequently Asked Questions Page" />

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            What services/products do you offer?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            We offer custom software development, IT consulting, and cloud
            hosting solutions, all designed to deliver high quality and reliable
            results to meet our clients’ needs.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            How do I create an account or sign up?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            To create an account, click on the "Sign Up" button and fill in the
            required details including your email, username, and password.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            How do I contact support?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            You can contact support via the "Help" section on the top menu or by
            sending an email to support@example.com.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            Is my data secure?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Yes, we implement industry-standard security measures including data
            encryption and secure authentication to protect your information.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            How can I reset my password?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            If you forgot your password, click on "Forgot Password" on the login
            page and follow the instructions to reset it via email.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default FAQ;
