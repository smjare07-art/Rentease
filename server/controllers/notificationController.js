const Notification =
require("../models/Notification");


// GET USER NOTIFICATIONS

exports.getNotifications =
async (req,res)=>{

  try {

    const notifications =
    await Notification.find({

      user:req.params.userId
    })

    .sort({

      createdAt:-1
    });

    res.status(200).json(
      notifications
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};



// MARK READ

exports.markRead =
async (req,res)=>{

  try {

    await Notification.findByIdAndUpdate(

      req.params.id,

      {

        read:true
      }
    );

    res.status(200).json({

      message:"Read"
    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};