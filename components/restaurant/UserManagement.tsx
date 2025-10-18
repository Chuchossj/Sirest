import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { 
  Users, 
  UserPlus,
  Edit,
  Trash2,
  Search,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  Calendar,
  Phone,
  Mail,
  MapPin,
  UserCheck,
  CreditCard,
  ChefHat,
  Smartphone
} from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "administrador" | "mesero" | "cajero" | "cocinero";
  status: "activo" | "inactivo" | "suspendido";
  lastLogin: string;
  createdAt: string;
  schedule?: string;
  address?: string;
  salary?: number;
  permissions: string[];
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

const users: User[] = [
  {
    id: 1,
    name: "Juan Carlos Administrador",
    email: "admin@restaurant.com",
    phone: "+57 300 123 4567",
    role: "administrador",
    status: "activo",
    lastLogin: "2024-11-17 09:15",
    createdAt: "2024-01-15",
    schedule: "Lunes a Viernes 8:00-18:00",
    salary: 3500000,
    permissions: ["all"]
  },
  {
    id: 2,
    name: "Ana María González",
    email: "ana.gonzalez@restaurant.com",
    phone: "+57 300 234 5678",
    role: "mesero",
    status: "activo",
    lastLogin: "2024-11-17 11:30",
    createdAt: "2024-03-20",
    schedule: "Lunes a Sábado 11:00-20:00",
    address: "Calle 123 #45-67, Bogotá",
    salary: 1500000,
    permissions: ["orders_create", "orders_view", "tables_manage", "menu_view"]
  },
  {
    id: 3,
    name: "Luis Fernando Pérez",
    email: "luis.perez@restaurant.com",
    phone: "+57 300 345 6789",
    role: "cajero",
    status: "activo",
    lastLogin: "2024-11-17 08:45",
    createdAt: "2024-02-10",
    schedule: "Martes a Domingo 9:00-17:00",
    address: "Carrera 45 #12-34, Bogotá",
    salary: 1800000,
    permissions: ["payments_process", "receipts_generate", "cash_manage", "orders_view"]
  },
  {
    id: 4,
    name: "Carlos Eduardo Rodríguez",
    email: "carlos.rodriguez@restaurant.com",
    phone: "+57 300 456 7890",
    role: "cocinero",
    status: "activo",
    lastLogin: "2024-11-17 10:00",
    createdAt: "2024-01-25",
    schedule: "Miércoles a Lunes 10:00-22:00",
    address: "Avenida 68 #23-45, Bogotá",
    salary: 2200000,
    permissions: ["kitchen_orders", "inventory_consume", "menu_modify"]
  },
  {
    id: 5,
    name: "María José López",
    email: "maria.lopez@restaurant.com",
    phone: "+57 300 567 8901",
    role: "cocinero",
    status: "inactivo",
    lastLogin: "2024-11-10 16:20",
    createdAt: "2024-05-15",
    schedule: "Lunes a Viernes 11:00-19:00",
    address: "Calle 50 #78-90, Bogotá",
    salary: 2000000,
    permissions: ["kitchen_orders", "inventory_consume"]
  },
  {
    id: 6,
    name: "Roberto Silva",
    email: "roberto.silva@restaurant.com",
    phone: "+57 300 678 9012",
    role: "mesero",
    status: "suspendido",
    lastLogin: "2024-11-05 14:30",
    createdAt: "2024-06-01",
    schedule: "Fines de semana 12:00-21:00",
    address: "Transversal 15 #56-78, Bogotá",
    salary: 1400000,
    permissions: ["orders_view", "tables_manage"]
  }
];

const permissions: Permission[] = [
  { id: "all", name: "Acceso Total", description: "Acceso completo al sistema", category: "Administración" },
  { id: "orders_create", name: "Crear Pedidos", description: "Crear nuevos pedidos", category: "Pedidos" },
  { id: "orders_view", name: "Ver Pedidos", description: "Visualizar pedidos existentes", category: "Pedidos" },
  { id: "orders_modify", name: "Modificar Pedidos", description: "Editar pedidos existentes", category: "Pedidos" },
  { id: "tables_manage", name: "Gestionar Mesas", description: "Asignar y gestionar mesas", category: "Mesas" },
  { id: "payments_process", name: "Procesar Pagos", description: "Procesar transacciones", category: "Pagos" },
  { id: "receipts_generate", name: "Generar Facturas", description: "Crear facturas y recibos", category: "Pagos" },
  { id: "cash_manage", name: "Gestionar Caja", description: "Manejar dinero en efectivo", category: "Pagos" },
  { id: "kitchen_orders", name: "Órdenes de Cocina", description: "Ver y gestionar órdenes en cocina", category: "Cocina" },
  { id: "inventory_consume", name: "Consumir Inventario", description: "Registrar uso de ingredientes", category: "Inventario" },
  { id: "inventory_manage", name: "Gestionar Inventario", description: "Administrar stock completo", category: "Inventario" },
  { id: "menu_view", name: "Ver Menú", description: "Consultar elementos del menú", category: "Menú" },
  { id: "menu_modify", name: "Modificar Menú", description: "Editar precios y disponibilidad", category: "Menú" },
  { id: "reports_view", name: "Ver Reportes", description: "Acceder a reportes del sistema", category: "Reportes" },
  { id: "users_manage", name: "Gestionar Usuarios", description: "Administrar usuarios del sistema", category: "Usuarios" }
];

const roleIcons = {
  administrador: UserCheck,
  mesero: Users,
  cajero: CreditCard,
  cocinero: ChefHat
};

const roleColors = {
  administrador: "bg-red-100 text-red-800",
  mesero: "bg-blue-100 text-blue-800",
  cajero: "bg-green-100 text-green-800",
  cocinero: "bg-orange-100 text-orange-800"
};

const statusColors = {
  activo: "bg-green-100 text-green-800 border-green-200",
  inactivo: "bg-gray-100 text-gray-800 border-gray-200",
  suspendido: "bg-red-100 text-red-800 border-red-200"
};

const statusIcons = {
  activo: CheckCircle,
  inactivo: Clock,
  suspendido: XCircle
};

export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("todos");
  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "todos" || user.role === selectedRole;
    const matchesStatus = selectedStatus === "todos" || user.status === selectedStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getActiveUsers = () => users.filter(user => user.status === "activo").length;
  const getInactiveUsers = () => users.filter(user => user.status === "inactivo").length;
  const getSuspendedUsers = () => users.filter(user => user.status === "suspendido").length;
  const getTotalSalaries = () => users.filter(user => user.status === "activo").reduce((sum, user) => sum + (user.salary || 0), 0);

  const getUserInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getRoleLabel = (role: string) => {
    const labels = {
      administrador: "Administrador",
      mesero: "Mesero",
      cajero: "Cajero",
      cocinero: "Cocinero"
    };
    return labels[role as keyof typeof labels];
  };

  const getPermissionsByCategory = () => {
    const grouped: { [key: string]: Permission[] } = {};
    permissions.forEach(permission => {
      if (!grouped[permission.category]) {
        grouped[permission.category] = [];
      }
      grouped[permission.category].push(permission);
    });
    return grouped;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
          <p className="text-gray-600 mt-1">
            Administración de personal y permisos del sistema
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Nuevo Usuario
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Agregar Nuevo Usuario</DialogTitle>
                <DialogDescription>
                  Registra un nuevo empleado en el sistema
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre Completo</Label>
                    <Input id="name" placeholder="Ej: Juan Pérez" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" placeholder="juan@restaurant.com" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" placeholder="+57 300 123 4567" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Rol</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar rol" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="administrador">Administrador</SelectItem>
                        <SelectItem value="mesero">Mesero</SelectItem>
                        <SelectItem value="cajero">Cajero</SelectItem>
                        <SelectItem value="cocinero">Cocinero</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Input id="address" placeholder="Calle 123 #45-67, Ciudad" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="schedule">Horario</Label>
                    <Input id="schedule" placeholder="Ej: Lunes a Viernes 9:00-17:00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salary">Salario</Label>
                    <Input id="salary" type="number" placeholder="0" />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Permisos</Label>
                  <div className="space-y-4 max-h-64 overflow-y-auto">
                    {Object.entries(getPermissionsByCategory()).map(([category, perms]) => (
                      <div key={category}>
                        <h4 className="font-medium text-sm text-gray-700 mb-2">{category}</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {perms.map(permission => (
                            <div key={permission.id} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id={permission.id}
                                className="rounded border-gray-300"
                              />
                              <label htmlFor={permission.id} className="text-sm">
                                {permission.name}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAddUserOpen(false)}>
                    Crear Usuario
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configuración
          </Button>
        </div>
      </div>

      {/* Estadísticas de usuarios */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usuarios Activos</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{getActiveUsers()}</div>
            <div className="text-xs text-gray-600">
              de {users.length} totales
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactivos</CardTitle>
            <Clock className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getInactiveUsers()}</div>
            <div className="text-xs text-gray-600">
              {getSuspendedUsers()} suspendidos
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nómina Mensual</CardTitle>
            <CreditCard className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${getTotalSalaries().toLocaleString()}</div>
            <div className="text-xs text-gray-600">
              Solo usuarios activos
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nuevos este Mes</CardTitle>
            <UserPlus className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <div className="text-xs text-gray-600">
              +1 vs mes anterior
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="users">Usuarios</TabsTrigger>
          <TabsTrigger value="permissions">Permisos</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          {/* Filtros de búsqueda */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Buscar usuarios..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Rol" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos los roles</SelectItem>
                      <SelectItem value="administrador">Administrador</SelectItem>
                      <SelectItem value="mesero">Mesero</SelectItem>
                      <SelectItem value="cajero">Cajero</SelectItem>
                      <SelectItem value="cocinero">Cocinero</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="activo">Activos</SelectItem>
                      <SelectItem value="inactivo">Inactivos</SelectItem>
                      <SelectItem value="suspendido">Suspendidos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lista de usuarios */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredUsers.map((user) => {
              const RoleIcon = roleIcons[user.role];
              const StatusIcon = statusIcons[user.status];
              return (
                <Card key={user.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-gray-100">
                            {getUserInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge className={roleColors[user.role]}>
                        <RoleIcon className="h-3 w-3 mr-1" />
                        {getRoleLabel(user.role)}
                      </Badge>
                      <Badge className={statusColors[user.status]}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{user.phone}</span>
                      </div>
                      {user.address && (
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="truncate">{user.address}</span>
                        </div>
                      )}
                      {user.schedule && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="truncate">{user.schedule}</span>
                        </div>
                      )}
                      {user.salary && (
                        <div className="flex items-center space-x-2">
                          <CreditCard className="h-4 w-4 text-gray-400" />
                          <span>${user.salary.toLocaleString()}/mes</span>
                        </div>
                      )}
                    </div>

                    <div className="border-t pt-3">
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Último acceso:</span>
                        <span>{new Date(user.lastLogin).toLocaleDateString('es-ES')}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Miembro desde:</span>
                        <span>{new Date(user.createdAt).toLocaleDateString('es-ES')}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full" size="sm">
                      <Shield className="h-4 w-4 mr-2" />
                      Ver Permisos ({user.permissions.length})
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Permisos</CardTitle>
              <CardDescription>
                Configuración de permisos por categoría y rol
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(getPermissionsByCategory()).map(([category, perms]) => (
                  <div key={category}>
                    <h3 className="font-semibold text-lg mb-4 flex items-center space-x-2">
                      <Shield className="h-5 w-5 text-blue-600" />
                      <span>{category}</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {perms.map(permission => (
                        <Card key={permission.id} className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium">{permission.name}</h4>
                              <p className="text-sm text-gray-600 mt-1">{permission.description}</p>
                            </div>
                            <Badge variant="outline" className="ml-2">
                              {permission.id}
                            </Badge>
                          </div>
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-xs text-gray-500">
                              Roles con este permiso: 
                              <span className="ml-1 font-medium">
                                {users.filter(user => 
                                  user.permissions.includes(permission.id) || user.permissions.includes("all")
                                ).length} usuarios
                              </span>
                            </p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}