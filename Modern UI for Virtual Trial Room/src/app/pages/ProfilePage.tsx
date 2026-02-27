import { useState } from "react";
import { motion } from "motion/react";
import { User, Mail, Calendar, Palette, Heart, ShoppingBag, Camera, Settings } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  const userData = {
    name: "Emma Johnson",
    email: "emma.johnson@example.com",
    joinedDate: "January 2024",
    skinTone: "Warm Undertone - Spring",
    skinToneHex: "#F5D5B5",
    avatar: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzcxNzMzOTg1fDA&ixlib=rb-4.1.0&q=80&w=1080"
  };

  const stats = [
    { label: "Outfits Tried", value: "47", icon: ShoppingBag, color: "text-primary" },
    { label: "Favorites", value: "12", icon: Heart, color: "text-coral" },
    { label: "Color Matches", value: "8", icon: Palette, color: "text-accent" }
  ];

  const colorHistory = [
    { color: "#FF6B6B", name: "Coral Pink", date: "Feb 20, 2026", match: 96 },
    { color: "#14B8A6", name: "Teal Green", date: "Feb 18, 2026", match: 94 },
    { color: "#F59E0B", name: "Golden Yellow", date: "Feb 15, 2026", match: 92 },
    { color: "#FFAB91", name: "Peachy Orange", date: "Feb 12, 2026", match: 90 }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-purple-50 via-white to-teal-50 px-4 py-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <Card className="p-8 mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="relative group">
                <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                  <ImageWithFallback
                    src={userData.avatar}
                    alt={userData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button className="absolute bottom-2 right-2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{userData.name}</h1>
                    <div className="flex flex-col gap-2 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span>{userData.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Joined {userData.joinedDate}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant={isEditing ? "default" : "outline"}
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {isEditing ? "Save Changes" : "Edit Profile"}
                  </Button>
                </div>

                {/* Skin Tone Badge */}
                <div className="inline-flex items-center gap-3 px-4 py-3 bg-secondary rounded-xl">
                  <div
                    className="w-12 h-12 rounded-full border-4 border-white shadow-md"
                    style={{ backgroundColor: userData.skinToneHex }}
                  ></div>
                  <div>
                    <div className="text-sm text-muted-foreground">Your Skin Tone</div>
                    <div className="font-semibold">{userData.skinTone}</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="account" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="colors">Color History</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
            </TabsList>

            {/* Account Tab */}
            <TabsContent value="account">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6">Account Information</h2>
                <div className="space-y-4 max-w-2xl">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      defaultValue={userData.name}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue={userData.email}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      disabled={!isEditing}
                    />
                  </div>
                  {isEditing && (
                    <div className="pt-4">
                      <Button className="bg-primary hover:bg-primary/90">
                        Save Changes
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            </TabsContent>

            {/* Color History Tab */}
            <TabsContent value="colors">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6">Your Color Match History</h2>
                <div className="space-y-4">
                  {colorHistory.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-4 p-4 bg-secondary rounded-xl hover:shadow-md transition-shadow"
                    >
                      <div
                        className="w-16 h-16 rounded-xl shadow-md flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          {item.match}%
                        </div>
                        <div className="text-xs text-muted-foreground">Match</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Preferences Tab */}
            <TabsContent value="preferences">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6">Style Preferences</h2>
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <Label className="mb-3 block">Favorite Categories</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Dresses", "Tops", "Casual", "Formal", "Accessories"].map(
                        (category) => (
                          <button
                            key={category}
                            className="px-4 py-2 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                          >
                            {category}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <Label className="mb-3 block">Notification Preferences</Label>
                    <div className="space-y-3">
                      {[
                        "New color recommendations",
                        "Weekly style tips",
                        "Special offers",
                        "New arrivals"
                      ].map((pref) => (
                        <label
                          key={pref}
                          className="flex items-center gap-3 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-5 h-5 rounded"
                          />
                          <span>{pref}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button className="bg-primary hover:bg-primary/90">
                      Save Preferences
                    </Button>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
