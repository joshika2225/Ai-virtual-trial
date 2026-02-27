import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { UploadPhotoPage } from "./pages/UploadPhotoPage";
import { SkinToneResultPage } from "./pages/SkinToneResultPage";
import { GalleryPage } from "./pages/GalleryPage";
import { VirtualTryOnPage } from "./pages/VirtualTryOnPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LandingPage },
      { path: "auth", Component: AuthPage },
      { path: "upload", Component: UploadPhotoPage },
      { path: "skin-tone-result", Component: SkinToneResultPage },
      { path: "gallery", Component: GalleryPage },
      { path: "try-on/:itemId", Component: VirtualTryOnPage },
      { path: "favorites", Component: FavoritesPage },
      { path: "profile", Component: ProfilePage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);