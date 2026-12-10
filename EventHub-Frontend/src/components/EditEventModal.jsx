import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import modalBg from "../images/modalbg.png";
import EditEvent from "./EditEvent";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "100%", sm: 1250 },
  maxHeight: "100vh",
  overflowY: "auto",
  overflowX: "hidden",
  boxSizing: "border-box",
  backgroundImage: `linear-gradient(
    rgba(5, 6, 14, 0.82),
    rgba(5, 6, 14, 0.92)
  ), url(${modalBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  color: "#fff",
  border: "1px solid #ed1745",
  borderRadius: 3,
  boxShadow: "0 0 25px rgba(237, 23, 69, 0.15)",
  p: 3,
  outline: "none",
  overscrollBehavior: "contain",
};

export default function CreatePostModal({ open, handleClose, eventId }) {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box sx={style}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h7" sx={{ color: "#fff", fontWeight: "bold" }}>
              <h1>
                Edit <span style={{ color: "#CD233A" }}>Event</span>
              </h1>
              <p>Update your event details and keep your audience informed.</p>
            </Typography>

            <IconButton onClick={handleClose} sx={{ color: "#fff" }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <EditEvent Id={eventId} />
          {console.log("modal",eventId)}
        </Box>
      </Fade>
    </Modal>
  );
}
