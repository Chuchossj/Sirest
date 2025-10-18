import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Alert, AlertDescription } from "../ui/alert";
import { 
  Eye, 
  EyeOff,
  Building2,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Utensils
} from "lucide-react";

interface SecureLoginProps {
  onLogin: (role: string, username: string, userData: any) => void;
  onPasswordReset?: () => void;
}

// Base de datos simulada de usuarios
const USER_DATABASE = {
  "admin": {
    password: "admin123",
    role: "administrador",
    name: "Administrador Principal",
    email: "admin@globatech.com",
    permissions: ["all"]
  },
  "mesero1": {
    password: "mesero123",
    role: "mesero",
    name: "Ana María González",
    email: "ana.gonzalez@globatech.com",
    permissions: ["orders", "tables", "menu"]
  },
  "cajero1": {
    password: "cajero123",
    role: "cajero",
    name: "Luis Fernando Pérez",
    email: "luis.perez@globatech.com",
    permissions: ["payments", "receipts", "cash"]
  },
  "chef1": {
    password: "chef123",
    role: "cocinero",
    name: "Carlos Eduardo Rodríguez",
    email: "carlos.rodriguez@globatech.com",
    permissions: ["kitchen", "orders_status", "inventory_consume"]
  },
  "cliente123": {
    password: "cliente123",
    role: "cliente",
    name: "Cliente Demo",
    email: "cliente@example.com",
    orderNumber: "ORD-2024-001",
    tableNumber: "12"
  }
};

export function SecureLogin({ onLogin, onPasswordReset }: SecureLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  const validateCredentials = async (username: string, password: string) => {
    // Simular latencia de red
    await new Promise(resolve => setTimeout(resolve, 1500));

    const user = USER_DATABASE[username.toLowerCase() as keyof typeof USER_DATABASE];
    
    if (!user || user.password !== password) {
      throw new Error("Credenciales inválidas");
    }
    
    return user;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      setError("Por favor complete todos los campos");
      return;
    }

    if (attempts >= 3) {
      setError("Demasiados intentos fallidos. Contacte al administrador.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const userData = await validateCredentials(username, password);
      
      // Log de auditoría (simulado)
      console.log(`[AUDIT] Acceso exitoso: ${username} - ${new Date().toISOString()}`);
      
      onLogin(userData.role, userData.name, userData);
    } catch (err) {
      setAttempts(prev => prev + 1);
      setError("Usuario o contraseña incorrectos");
      
      // Log de auditoría (simulado)
      console.log(`[AUDIT] Intento fallido: ${username} - ${new Date().toISOString()}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAccess = async (role: string) => {
    const credentials = {
      administrador: { username: "admin", password: "admin123" },
      mesero: { username: "mesero1", password: "mesero123" },
      cajero: { username: "cajero1", password: "cajero123" },
      cocinero: { username: "chef1", password: "chef123" },
      cliente: { username: "cliente123", password: "cliente123" }
    };

    const cred = credentials[role as keyof typeof credentials];
    if (cred) {
      setUsername(cred.username);
      setPassword(cred.password);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Panel izquierdo - Branding */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="text-center lg:text-left">
            {/* Logo y Branding */}
            <div className="flex items-center justify-center lg:justify-start space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl flex items-center justify-center shadow-xl">
                <Utensils className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 via-purple-900 to-orange-600 bg-clip-text text-transparent">
                  SIREST
                </h1>
                <p className="text-lg text-gray-600">Sistema Integral de Restaurante</p>
              </div>
            </div>
            
            {/* Descripción */}
            <div className="space-y-4 mb-8">
              <h2 className="text-2xl font-semibold text-blue-900">
                Tecnología Avanzada para tu Restaurante
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Gestiona de manera eficiente todas las operaciones de tu restaurante con nuestro 
                sistema integral desarrollado por Globatech S.A.S. Desde pedidos hasta facturación, 
                todo en una plataforma segura y moderna.
              </p>
            </div>

            {/* Características */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-white/70 rounded-lg backdrop-blur">
                <Shield className="h-6 w-6 text-blue-600" />
                <span className="text-sm font-medium">Seguridad Avanzada</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white/70 rounded-lg backdrop-blur">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
                <span className="text-sm font-medium">Gestión Integral</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white/70 rounded-lg backdrop-blur">
                <Building2 className="h-6 w-6 text-purple-600" />
                <span className="text-sm font-medium">Multi-Rol</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white/70 rounded-lg backdrop-blur">
                <Utensils className="h-6 w-6 text-orange-600" />
                <span className="text-sm font-medium">Tiempo Real</span>
              </div>
            </div>
          </div>

          {/* Powered by */}
          <div className="text-center lg:text-left">
            <Badge variant="outline" className="bg-white/80 border-gray-300">
              <Building2 className="h-3 w-3 mr-2" />
              Powered by Globatech S.A.S
            </Badge>
          </div>
        </div>

        {/* Panel derecho - Login */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md shadow-2xl border-0 bg-white/95 backdrop-blur">
            <CardHeader className="text-center space-y-2">
              <CardTitle className="text-2xl font-bold text-blue-900">Iniciar Sesión</CardTitle>
              <CardDescription className="text-gray-600">
                Acceda a su cuenta de SIREST de forma segura
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Alertas de Error */}
              {error && (
                <Alert variant="destructive" className="border-red-200 bg-red-50">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Intentos restantes */}
              {attempts > 0 && attempts < 3 && (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    Intentos restantes: {3 - attempts}
                  </AlertDescription>
                </Alert>
              )}

              {/* Formulario */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-blue-900 font-medium">
                    Usuario
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Ingrese su usuario"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={isLoading || attempts >= 3}
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-blue-900 font-medium">
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Ingrese su contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading || attempts >= 3}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 pr-12"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-900 to-purple-900 hover:from-blue-800 hover:to-purple-800 text-white font-medium py-3 rounded-lg transition-all duration-200 shadow-lg"
                  disabled={isLoading || attempts >= 3}
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Verificando credenciales...
                    </>
                  ) : (
                    "Ingresar al Sistema"
                  )}
                </Button>
              </form>

              {/* Accesos rápidos para demo */}
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-3">Accesos rápidos para demostración:</p>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAccess("administrador")}
                    disabled={isLoading || attempts >= 3}
                    className="text-xs border-blue-200 text-blue-700 hover:bg-blue-50"
                  >
                    Administrador
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAccess("mesero")}
                    disabled={isLoading || attempts >= 3}
                    className="text-xs border-purple-200 text-purple-700 hover:bg-purple-50"
                  >
                    Mesero
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAccess("cajero")}
                    disabled={isLoading || attempts >= 3}
                    className="text-xs border-orange-200 text-orange-700 hover:bg-orange-50"
                  >
                    Cajero
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAccess("cocinero")}
                    disabled={isLoading || attempts >= 3}
                    className="text-xs border-yellow-200 text-yellow-700 hover:bg-yellow-50"
                  >
                    Cocinero
                  </Button>
                </div>
                
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAccess("cliente")}
                  disabled={isLoading || attempts >= 3}
                  className="w-full text-xs border-gray-200 text-gray-700 hover:bg-gray-50"
                >
                  Acceso Cliente
                </Button>
              </div>

              {/* Enlace para restablecer contraseña */}
              {onPasswordReset && (
                <div className="text-center pt-2">
                  <Button 
                    type="button"
                    variant="link" 
                    size="sm"
                    onClick={onPasswordReset}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    ¿Olvidaste tu contraseña?
                  </Button>
                </div>
              )}

              {/* Footer de seguridad */}
              <div className="text-center pt-4 border-t">
                <p className="text-xs text-gray-500">
                  © 2024 Globatech S.A.S. Todos los derechos reservados.
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Conexión segura SSL • Auditoría completa
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}