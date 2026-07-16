const UserProfile = require("../models/UserProfile");

// CREATE PROFILE
exports.createProfile = async (req, res) => {
try {
const clerkId = req.auth?.userId;

```
if (!clerkId) {
  return res.status(401).json({
    message: "Unauthorized",
  });
}

const { name, email, bio } = req.body;

if (!name || !email) {
  return res.status(400).json({
    message: "Name and email are required",
  });
}

const existingProfile = await UserProfile.findOne({
  clerkId,
});

if (existingProfile) {
  return res.status(400).json({
    message: "Profile already exists",
  });
}

const profile = await UserProfile.create({
  clerkId,
  name,
  email,
  bio,
});

res.status(201).json({
  message: "Profile created successfully",
  profile,
});
```

} catch (error) {
res.status(500).json({
error: error.message,
});
}
};

// GET PROFILE
exports.getProfile = async (req, res) => {
try {
const clerkId = req.auth?.userId;

```
if (!clerkId) {
  return res.status(401).json({
    message: "Unauthorized",
  });
}

const profile = await UserProfile.findOne({
  clerkId,
});

if (!profile) {
  return res.status(404).json({
    message: "Profile not found",
  });
}

res.status(200).json(profile);
```

} catch (error) {
res.status(500).json({
error: error.message,
});
}
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
try {
const clerkId = req.auth?.userId;

```
if (!clerkId) {
  return res.status(401).json({
    message: "Unauthorized",
  });
}

const { name, email, bio } = req.body;

const profile = await UserProfile.findOneAndUpdate(
  {
    clerkId,
  },
  {
    name,
    email,
    bio,
  },
  {
    new: true,
    runValidators: true,
  }
);

if (!profile) {
  return res.status(404).json({
    message: "Profile not found",
  });
}

res.status(200).json({
  message: "Profile updated successfully",
  profile,
});
```

} catch (error) {
res.status(500).json({
error: error.message,
});
}
};

// DELETE PROFILE
exports.deleteProfile = async (req, res) => {
try {
const clerkId = req.auth?.userId;

```
if (!clerkId) {
  return res.status(401).json({
    message: "Unauthorized",
  });
}

const deletedProfile = await UserProfile.findOneAndDelete({
  clerkId,
});

if (!deletedProfile) {
  return res.status(404).json({
    message: "Profile not found",
  });
}

res.status(200).json({
  message: "Profile deleted successfully",
});
```

} catch (error) {
res.status(500).json({
error: error.message,
});
}
};
