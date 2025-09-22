const locationSchema = require('../models/location.model');

// Tạm thời lưu dữ liệu trong memory (không cần database)
let locations = [];

const locationController = {
    getLocations: async (req, res) => {
        try {
            res.status(200).json({
                success: true,
                data: locations,
                message: "Lấy danh sách location thành công"
            });
        } catch (err) {
            res.status(500).json({ 
                success: false,
                message: err.message 
            });
        }
    },

    createLocation: async (req, res) => {
        try {
            const newLocation = {
                id: Date.now(),
                ...req.body,
                createdAt: new Date()
            };
            locations.push(newLocation);
            
            res.status(200).json({
                success: true,
                data: newLocation,
                message: "Tạo location thành công"
            });
        } catch (err) {
            res.status(500).json({ 
                success: false,
                message: err.message 
            });
        }
    },

    deleteLocations: async (req, res) => {
        try {
            const deletedCount = locations.length;
            locations = [];
            
            res.status(200).json({
                success: true,
                data: { deletedCount },
                message: `Đã xóa ${deletedCount} location`
            });
        } catch (err) {
            res.status(500).json({ 
                success: false,
                message: err.message 
            });
        }
    }

};

module.exports = locationController;
