import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Avatar } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { toast } from "sonner@2.0.3";
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Building2, 
  Shield, 
  Key, 
  Bell,
  Eye,
  EyeOff,
  Save,
  Edit,
  UserCheck,
  Users,
  CreditCard,
  ChefHat
} from "lucide-react";

interface UserProfileProps {
  userSession: {
    role: string;
    username: string;
    userData: any;
  };
  onUpdate: (updatedData: any) => void;
}

const getRoleIcon = (role: string) => {
  const icons = {
    administrador: UserCheck,
    mesero: Users,
    cajero: CreditCard,
    cocinero: ChefHat
  };
  return icons[role as keyof typeof icons] || User;
};

const getRoleColor = (role: string) => {
  const colors = {
    administrador: "bg-blue-100 text-blue-800 border-blue-300",
    mesero: "bg-purple-100 text-purple-800 border-purple-300",
    cajero: "bg-orange-100 text-orange-800 border-orange-300",
    cocinero: "bg-yellow-100 text-yellow-800 border-yellow-300"
  };
  return colors[role as keyof typeof colors] || "bg-gray-100 text-gray-800";
};

export function UserProfile({ userSession, onUpdate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [profileData, setProfileData] = useState({
    firstName: userSession.userData?.firstName || "Juan",
    lastName: userSession.userData?.lastName || "Pérez",
    email: userSession.userData?.email || `${userSession.username}@globatech.com`,
    phone: userSession.userData?.phone || "+57 300 123 4567",
    position: userSession.userData?.position || getRoleDisplayName(userSession.role),
    department: userSession.userData?.department || getDepartmentName(userSession.role),
    startDate: userSession.userData?.startDate || "2024-01-15",
    location: userSession.userData?.location || "Bogotá, Colombia"
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [preferences, setPreferences] = useState({
    notifications: userSession.userData?.preferences?.notifications || true,
    emailAlerts: userSession.userData?.preferences?.emailAlerts || true,
    soundEnabled: userSession.userData?.preferences?.soundEnabled || false,
    darkMode: userSession.userData?.preferences?.darkMode || false,
    language: userSession.userData?.preferences?.language || "es"
  });

  function getRoleDisplayName(role: string) {
    const roleNames = {
      administrador: "Administrador del Sistema",
      mesero: "Mesero - Encargado de Servicio",
      cajero: "Cajero - Especialista en Pagos",
      cocinero: "Cocinero - Chef de Cocina"
    };
    return roleNames[role as keyof typeof roleNames] || "Usuario";
  }

  function getDepartmentName(role: string) {
    const departments = {
      administrador: "Administración",
      mesero: "Servicio al Cliente",
      cajero: "Finanzas y Pagos",
      cocinero: "Cocina y Producción"
    };
    return departments[role as keyof typeof departments] || "General";
  }

  const handleProfileUpdate = () => {
    // Simular actualización del perfil
    const updatedData = {
      ...userSession.userData,
      ...profileData,
      preferences
    };
    
    onUpdate(updatedData);
    setIsEditing(false);
    toast.success("Perfil actualizado exitosamente");
  };

  const handlePasswordChange = () => {
    if (!passwordData.currentPassword) {
      toast.error("Ingrese su contraseña actual");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("La nueva contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    // Simular cambio de contraseña
    toast.success("Contraseña actualizada exitosamente");
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  const RoleIcon = getRoleIcon(userSession.role);

  return (
    <div className="space-y-6">
      {/* Header del Perfil */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20 bg-white/20 border-2 border-white/30">
              <div className="w-full h-full bg-white/10 rounded-full flex items-center justify-center">
                <RoleIcon className="h-10 w-10 text-white" />
              </div>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">{profileData.firstName} {profileData.lastName}</h1>
              <p className="text-blue-100">{profileData.position}</p>
              <Badge className={`mt-2 ${getRoleColor(userSession.role)} bg-white/20 text-white border-white/30`}>
                <RoleIcon className="h-3 w-3 mr-2" />
                {userSession.role.charAt(0).toUpperCase() + userSession.role.slice(1)}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-blue-100">Usuario activo desde</p>
            <p className="font-semibold">{new Date(profileData.startDate).toLocaleDateString('es-ES')}</p>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile" className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span>Mi Perfil</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Seguridad</span>
          </TabsTrigger>
          <TabsTrigger value="preferences" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Preferencias</span>
          </TabsTrigger>
        </TabsList>

        {/* Pestaña de Perfil */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-blue-600" />
                    <span>Información Personal</span>
                  </CardTitle>
                  <CardDescription>
                    Gestiona tu información personal y datos de contacto
                  </CardDescription>
                </div>
                <Button
                  variant={isEditing ? "default" : "outline"}
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>{isEditing ? "Cancelar" : "Editar"}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span>Nombre</span>
                  </Label>
                  <Input
                    id="firstName"
                    value={profileData.firstName}
                    onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                    disabled={!isEditing}
                    className="bg-gray-50"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span>Apellido</span>
                  </Label>
                  <Input
                    id="lastName"
                    value={profileData.lastName}
                    onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                    disabled={!isEditing}
                    className="bg-gray-50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span>Correo Electrónico</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    disabled={!isEditing}
                    className="bg-gray-50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span>Teléfono</span>
                  </Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    disabled={!isEditing}
                    className="bg-gray-50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position" className="flex items-center space-x-2">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <span>Cargo</span>
                  </Label>
                  <Input
                    id="position"
                    value={profileData.position}
                    disabled
                    className="bg-gray-100"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department" className="flex items-center space-x-2">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <span>Departamento</span>
                  </Label>
                  <Input
                    id="department"
                    value={profileData.department}
                    disabled
                    className="bg-gray-100"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startDate" className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span>Fecha de Ingreso</span>
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={profileData.startDate}
                    disabled
                    className="bg-gray-100"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>Ubicación</span>
                  </Label>
                  <Input
                    id="location"
                    value={profileData.location}
                    onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                    disabled={!isEditing}
                    className="bg-gray-50"
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end space-x-3 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleProfileUpdate} className="flex items-center space-x-2">
                    <Save className="h-4 w-4" />
                    <span>Guardar Cambios</span>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pestaña de Seguridad */}
        <TabsContent value="security">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Key className="h-5 w-5 text-blue-600" />
                  <span>Cambiar Contraseña</span>
                </CardTitle>
                <CardDescription>
                  Actualiza tu contraseña para mantener tu cuenta segura
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Contraseña Actual</Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showCurrentPassword ? "text" : "password"}
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                      placeholder="Ingresa tu contraseña actual"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    >
                      {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nueva Contraseña</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                      placeholder="Ingresa tu nueva contraseña"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Nueva Contraseña</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                      placeholder="Confirma tu nueva contraseña"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Requisitos de contraseña:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Mínimo 6 caracteres</li>
                    <li>• Se recomienda incluir mayúsculas, minúsculas y números</li>
                    <li>• Evita usar información personal</li>
                  </ul>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handlePasswordChange} className="flex items-center space-x-2">
                    <Key className="h-4 w-4" />
                    <span>Actualizar Contraseña</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>Información de Seguridad</span>
                </CardTitle>
                <CardDescription>
                  Estado actual de la seguridad de tu cuenta
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Cuenta Verificada</p>
                        <p className="text-sm text-green-700">Tu cuenta está completamente verificada</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-300">Activo</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <p className="font-medium text-gray-900">Último acceso</p>
                      <p className="text-sm text-gray-600">Hoy, {new Date().toLocaleTimeString('es-ES')}</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="font-medium text-gray-900">Dispositivo</p>
                      <p className="text-sm text-gray-600">Navegador Web</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Pestaña de Preferencias */}
        <TabsContent value="preferences">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5 text-blue-600" />
                <span>Preferencias del Sistema</span>
              </CardTitle>
              <CardDescription>
                Personaliza tu experiencia en el sistema SIREST
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Notificaciones del Sistema</Label>
                    <p className="text-sm text-gray-600">Recibir notificaciones sobre pedidos y actividades</p>
                  </div>
                  <Switch
                    checked={preferences.notifications}
                    onCheckedChange={(checked) => setPreferences({...preferences, notifications: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Alertas por Correo</Label>
                    <p className="text-sm text-gray-600">Recibir alertas importantes por email</p>
                  </div>
                  <Switch
                    checked={preferences.emailAlerts}
                    onCheckedChange={(checked) => setPreferences({...preferences, emailAlerts: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Sonidos del Sistema</Label>
                    <p className="text-sm text-gray-600">Reproducir sonidos para nuevas notificaciones</p>
                  </div>
                  <Switch
                    checked={preferences.soundEnabled}
                    onCheckedChange={(checked) => setPreferences({...preferences, soundEnabled: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Modo Oscuro</Label>
                    <p className="text-sm text-gray-600">Usar tema oscuro para la interfaz</p>
                  </div>
                  <Switch
                    checked={preferences.darkMode}
                    onCheckedChange={(checked) => setPreferences({...preferences, darkMode: checked})}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button onClick={handleProfileUpdate} className="flex items-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Guardar Preferencias</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}