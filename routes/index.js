var express = require("express");
var router = express.Router();

const userModel = require("./users");
const postModel = require("./posts");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const upload = require("./multer");

passport.use(new LocalStrategy(userModel.authenticate()));

/* Home Page */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

router.get("/login", function (req, res, next) {
  const error = req.flash("error");
  console.log(error);
  res.render("login", { error });
});

router.get("/feed", function (req, res, next) {
  res.render("feed");
});

router.post(
  "/upload",
  isLoggedIn,
  upload.single("file"),
  async function (req, res) {
    if (!req.file) {
      return res.status(404).send("no files given");
    }

    const user = await userModel.findOne({
      username: req.session.passport.user
    });

    const postdata = await postModel.create({
      image: req.file.filename,
      imageText: req.body.filecaption,
      user: user._id
    });

    user.posts.push(postdata._id);
    await user.save();

    res.redirect("/profile");
  }
);

/* Profile Page */
router.get("/profile", isLoggedIn, async function (req, res) {
  const user = await userModel.findOne({
    username: req.session.passport.user
  }).populate("posts");

  console.log(user);
  res.render("profile", { user });
});

/* Register */
router.post("/register", function (req, res, next) {
  const { username, email, fullname, password } = req.body;

  const userData = new userModel({
    username,
    email,
    fullname
  });

  userModel.register(userData, password, function (err, user) {
    if (err) {
      console.log(err);
      return res.redirect("/");
    }

    passport.authenticate("local")(req, res, function () {
      res.redirect("/profile");
    });
  });
});

/* Login */
router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/profile",
    failureRedirect: "/login",
    failureFlash: true
  })
);

/* Logout */
router.get("/logout", function (req, res, next) {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/login");
  });
});

/* Middleware */
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.redirect("/login");
}

module.exports = router;
