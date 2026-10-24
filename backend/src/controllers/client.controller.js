const ApiResponse = require("../utils/ApiResponse");
const clientService = require("../services/client.service");
const {
    getClientNotifications,
    getClientNotificationStats,
    markClientNotificationAsRead,
    markAllClientNotificationsAsRead,
} = require("../services/notification.service");

const getNotifications = async (req, res, next) => {
    try {
        const notifications = await getClientNotifications(req.user._id, req.query);
        return res.status(200).json(
            new ApiResponse(200, "Notifications fetched successfully", notifications)
        );
    } catch (error) {
        next(error);
    }
};

const getNotificationStats = async (req, res, next) => {
    try {
        const stats = await getClientNotificationStats(req.user._id);
        return res.status(200).json(
            new ApiResponse(200, "Notification statistics fetched successfully", stats)
        );
    } catch (error) {
        next(error);
    }
};

const markAllNotificationsRead = async (req, res, next) => {
    try {
        await markAllClientNotificationsAsRead(req.user._id);
        return res.status(200).json(
            new ApiResponse(200, "All notifications marked as read")
        );
    } catch (error) {
        next(error);
    }
};

const markNotificationRead = async (req, res, next) => {
    try {
        const notification = await markClientNotificationAsRead(req.params.id, req.user._id);
        return res.status(200).json(
            new ApiResponse(200, "Notification marked as read", notification)
        );
    } catch (error) {
        next(error);
    }
};

const getMeetings = async (req, res, next) => {
    try {
        const meetings = await clientService.getClientMeetings(req.user.email);
        return res.status(200).json(
            new ApiResponse(200, "Meetings fetched successfully", meetings)
        );
    } catch (error) {
        next(error);
    }
};

const getMessages = async (req, res, next) => {
    try {
        const messages = await clientService.getClientMessages(req.user.email);
        return res.status(200).json(
            new ApiResponse(200, "Messages fetched successfully", messages)
        );
    } catch (error) {
        next(error);
    }
};

const sendMessage = async (req, res, next) => {
    try {
        const newMessage = await clientService.sendClientMessage(req.user, req.body);
        return res.status(201).json(
            new ApiResponse(201, "Message sent successfully", newMessage)
        );
    } catch (error) {
        next(error);
    }
};

const replyMessage = async (req, res, next) => {
    try {
        const message = await clientService.replyClientMessage(
            req.params.id,
            req.user.email,
            req.body.text
        );
        return res.status(200).json(
            new ApiResponse(200, "Reply sent successfully", message)
        );
    } catch (error) {
        next(error);
    }
};

const getPayments = async (req, res, next) => {
    try {
        const payments = await clientService.getClientPayments(req.user.email);
        return res.status(200).json(
            new ApiResponse(200, "Payments fetched successfully", payments)
        );
    } catch (error) {
        next(error);
    }
};

const getProjects = async (req, res, next) => {
    try {
        const projects = await clientService.getClientProjects(req.user);
        return res.status(200).json(
            new ApiResponse(200, "Projects fetched successfully", projects)
        );
    } catch (error) {
        next(error);
    }
};

const getDashboard = async (req, res, next) => {
    try {
        const data = await clientService.getClientDashboardData(req.user);
        return res.status(200).json(
            new ApiResponse(200, "Dashboard data fetched successfully", data)
        );
    } catch (error) {
        next(error);
    }
};

const getProjectRequests = async (req, res, next) => {
    try {
        const requests = await clientService.getClientProjectRequests(req.user.email);
        return res.status(200).json(
            new ApiResponse(200, "Project requests fetched successfully", requests)
        );
    } catch (error) {
        next(error);
    }
};

const createProjectRequest = async (req, res, next) => {
    try {
        const projectRequest = await clientService.createClientProjectRequest(req.user, req.body);
        return res.status(201).json(
            new ApiResponse(201, "Project request submitted successfully", projectRequest)
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getNotifications,
    getNotificationStats,
    markAllNotificationsRead,
    markNotificationRead,
    getMeetings,
    getMessages,
    sendMessage,
    replyMessage,
    getPayments,
    getProjects,
    getDashboard,
    getProjectRequests,
    createProjectRequest,
};
