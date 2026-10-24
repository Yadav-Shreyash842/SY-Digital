const express = require("express");
const auth = require("../middlewares/auth");
const authorize = require("../middlewares/authorize");
const ROLES = require("../constants/roles");
const clientController = require("../controllers/client.controller");

const router = express.Router();

// All client routes require auth + client role
router.use(auth, authorize(ROLES.CLIENT));

// Notifications
router.get("/notifications", clientController.getNotifications);
router.get("/notifications/stats", clientController.getNotificationStats);
router.patch("/notifications/read-all", clientController.markAllNotificationsRead);
router.patch("/notifications/:id/read", clientController.markNotificationRead);

// Meetings
router.get("/meetings", clientController.getMeetings);

// Messages
router.get("/messages", clientController.getMessages);
router.post("/messages", clientController.sendMessage);
router.patch("/messages/:id/reply", clientController.replyMessage);

// Payments
router.get("/payments", clientController.getPayments);

// Projects
router.get("/projects", clientController.getProjects);

// Dashboard
router.get("/dashboard", clientController.getDashboard);

// Project Requests
router.get("/project-requests", clientController.getProjectRequests);
router.post("/project-requests", clientController.createProjectRequest);

module.exports = router;
