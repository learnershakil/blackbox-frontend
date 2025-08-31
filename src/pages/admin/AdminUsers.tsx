import React, { useState } from 'react';
import { 
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Download,
  Eye,
  Edit,
  Trash2,
  Mail,
  DollarSign,
  Clock,
  Ban,
  CheckCircle
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Checkbox } from '@/components/ui/Checkbox';
import { Select } from '@/components/ui/Select';
import { formatPrice, formatDate } from '@/utils/format';

// User interfaces
interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'admin' | 'moderator';
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  emailVerified: boolean;
  lastLogin?: string;
  registrationDate: string;
  totalOrders: number;
  totalSpent: number;
  addresses: {
    id: string;
    type: 'shipping' | 'billing';
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
  }[];
  preferences: {
    newsletter: boolean;
    smsNotifications: boolean;
    orderUpdates: boolean;
  };
  notes?: string;
}

const AdminUsers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'email' | 'registrationDate' | 'totalSpent'>('registrationDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Mock data - replace with actual API calls
  const users: AdminUser[] = [
    {
      id: '1',
      email: 'john.smith@email.com',
      firstName: 'John',
      lastName: 'Smith',
      phone: '+1234567890',
      avatar: '/images/avatars/john.jpg',
      role: 'customer',
      status: 'active',
      emailVerified: true,
      lastLogin: '2024-01-22T10:30:00Z',
      registrationDate: '2023-06-15T09:20:00Z',
      totalOrders: 12,
      totalSpent: 2459.98,
      addresses: [
        {
          id: 'addr1',
          type: 'shipping',
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
          isDefault: true
        }
      ],
      preferences: {
        newsletter: true,
        smsNotifications: false,
        orderUpdates: true
      },
      notes: 'VIP customer, excellent payment history'
    },
    {
      id: '2',
      email: 'Shakil.johnson@email.com',
      firstName: 'Shakil',
      lastName: 'Johnson',
      phone: '+1234567891',
      role: 'customer',
      status: 'active',
      emailVerified: true,
      lastLogin: '2024-01-21T15:45:00Z',
      registrationDate: '2023-08-20T14:30:00Z',
      totalOrders: 8,
      totalSpent: 1829.50,
      addresses: [
        {
          id: 'addr2',
          type: 'shipping',
          street: '456 Oak Ave',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90210',
          country: 'USA',
          isDefault: true
        }
      ],
      preferences: {
        newsletter: true,
        smsNotifications: true,
        orderUpdates: true
      }
    },
    {
      id: '3',
      email: 'mike.chen@email.com',
      firstName: 'Mike',
      lastName: 'Chen',
      phone: '+1234567892',
      role: 'customer',
      status: 'pending',
      emailVerified: false,
      registrationDate: '2024-01-20T11:15:00Z',
      totalOrders: 1,
      totalSpent: 299.99,
      addresses: [
        {
          id: 'addr3',
          type: 'shipping',
          street: '789 Pine St',
          city: 'Seattle',
          state: 'WA',
          zipCode: '98101',
          country: 'USA',
          isDefault: true
        }
      ],
      preferences: {
        newsletter: false,
        smsNotifications: false,
        orderUpdates: true
      },
      notes: 'New customer, email verification pending'
    },
    {
      id: '4',
      email: 'admin@electronics.com',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      status: 'active',
      emailVerified: true,
      lastLogin: '2024-01-22T09:00:00Z',
      registrationDate: '2023-01-01T00:00:00Z',
      totalOrders: 0,
      totalSpent: 0,
      addresses: [],
      preferences: {
        newsletter: false,
        smsNotifications: false,
        orderUpdates: false
      },
      notes: 'System administrator account'
    },
    {
      id: '5',
      email: 'emma.wilson@email.com',
      firstName: 'Emma',
      lastName: 'Wilson',
      phone: '+1234567893',
      role: 'customer',
      status: 'suspended',
      emailVerified: true,
      lastLogin: '2024-01-10T08:20:00Z',
      registrationDate: '2023-03-10T16:45:00Z',
      totalOrders: 15,
      totalSpent: 3250.75,
      addresses: [
        {
          id: 'addr5',
          type: 'shipping',
          street: '321 Elm St',
          city: 'Chicago',
          state: 'IL',
          zipCode: '60601',
          country: 'USA',
          isDefault: true
        }
      ],
      preferences: {
        newsletter: true,
        smsNotifications: true,
        orderUpdates: true
      },
      notes: 'Account suspended due to chargeback dispute'
    }
  ];

  // Filter options
  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'customer', label: 'Customer' },
    { value: 'admin', label: 'Admin' },
    { value: 'moderator', label: 'Moderator' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'pending', label: 'Pending' }
  ];

  // Filter and sort users
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  }).sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'name':
        aValue = `${a.firstName} ${a.lastName}`;
        bValue = `${b.firstName} ${b.lastName}`;
        break;
      case 'email':
        aValue = a.email;
        bValue = b.email;
        break;
      case 'registrationDate':
        aValue = new Date(a.registrationDate).getTime();
        bValue = new Date(b.registrationDate).getTime();
        break;
      case 'totalSpent':
        aValue = a.totalSpent;
        bValue = b.totalSpent;
        break;
      default:
        aValue = a.registrationDate;
        bValue = b.registrationDate;
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Calculate stats
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const pendingUsers = users.filter(u => u.status === 'pending').length;
  const suspendedUsers = users.filter(u => u.status === 'suspended').length;
  const totalRevenue = users.reduce((sum, user) => sum + user.totalSpent, 0);

  // Handlers
  const handleUserSelect = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id));
    }
  };

  const handleViewUser = (user: AdminUser) => {
    console.log('Viewing user:', user.email);
    // Implement user detail view
  };

  const handleEditUser = (user: AdminUser) => {
    console.log('Editing user:', user.email);
    // Implement user edit
  };

  const handleDeleteUser = (user: AdminUser) => {
    console.log('Deleting user:', user.email);
    // Implement user deletion
  };

  const handleSuspendUser = (user: AdminUser) => {
    console.log('Suspending user:', user.email);
    // Implement user suspension
  };

  const handleActivateUser = (user: AdminUser) => {
    console.log('Activating user:', user.email);
    // Implement user activation
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk ${action} for users:`, selectedUsers);
    // Implement bulk actions
  };

  const handleExportUsers = () => {
    console.log('Exporting users...');
    // Implement CSV/Excel export
  };

  const handleSendEmail = (user: AdminUser) => {
    console.log('Sending email to user:', user.email);
    // Implement email functionality
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'pending': return 'warning';
      case 'suspended': return 'danger';
      case 'inactive': return 'secondary';
      default: return 'secondary';
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'danger';
      case 'moderator': return 'warning';
      case 'customer': return 'info';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage customer accounts and user permissions
          </p>
        </div>
        
        <div className="mt-4 flex space-x-3 sm:mt-0">
          <Button variant="outline" onClick={handleExportUsers}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Add User
          </Button>
          
          {selectedUsers.length > 0 && (
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => handleBulkAction('activate')}>
                <UserCheck className="h-4 w-4 mr-2" />
                Activate ({selectedUsers.length})
              </Button>
              <Button variant="outline" onClick={() => handleBulkAction('suspend')}>
                <UserX className="h-4 w-4 mr-2" />
                Suspend
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{totalUsers}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{activeUsers}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">{pendingUsers}</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Suspended</p>
              <p className="text-2xl font-bold text-red-600 mt-2">{suspendedUsers}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <Ban className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{formatPrice(totalRevenue)}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div>
            <Select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              options={roleOptions}
            />
          </div>
          
          <div>
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={statusOptions}
            />
          </div>
          
          <div>
            <Select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [newSortBy, newSortOrder] = e.target.value.split('-');
                setSortBy(newSortBy as any);
                setSortOrder(newSortOrder as any);
              }}
              options={[
                { value: 'registrationDate-desc', label: 'Newest First' },
                { value: 'registrationDate-asc', label: 'Oldest First' },
                { value: 'name-asc', label: 'Name A-Z' },
                { value: 'name-desc', label: 'Name Z-A' },
                { value: 'totalSpent-desc', label: 'Highest Spender' },
                { value: 'totalSpent-asc', label: 'Lowest Spender' }
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Checkbox
                checked={selectedUsers.length === filteredUsers.length}
                onChange={handleSelectAll}
              />
              <span className="ml-2 text-sm text-gray-600">
                {selectedUsers.length > 0 ? `${selectedUsers.length} selected` : 'Select all'}
              </span>
            </div>
            
            <div className="text-sm text-gray-500">
              {filteredUsers.length} users
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Orders
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Spent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Registered
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Login
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Checkbox
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => handleUserSelect(user.id)}
                        />
                        <div className="ml-4 flex items-center">
                          {user.avatar ? (
                            <img
                              className="h-8 w-8 rounded-full"
                              src={user.avatar}
                              alt={`${user.firstName} ${user.lastName}`}
                            />
                          ) : (
                            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                              <span className="text-xs font-medium text-gray-700">
                                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                              </span>
                            </div>
                          )}
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                            {user.phone && (
                              <div className="text-sm text-gray-500">{user.phone}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getRoleBadgeVariant(user.role)}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </Badge>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Badge variant={getStatusBadgeVariant(user.status)}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </Badge>
                        {!user.emailVerified && (
                          <span className="ml-2 text-xs text-red-600">Email unverified</span>
                        )}
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.totalOrders}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatPrice(user.totalSpent)}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(user.registrationDate)}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleViewUser(user)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleEditUser(user)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleSendEmail(user)}
                        >
                          <Mail className="h-4 w-4" />
                        </Button>
                        
                        {user.status === 'active' ? (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleSuspendUser(user)}
                          >
                            <Ban className="h-4 w-4 text-red-600" />
                          </Button>
                        ) : (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleActivateUser(user)}
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>
                        )}
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleDeleteUser(user)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                <span className="font-medium">{filteredUsers.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm" className="ml-2">Next</Button>
              </nav>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export { AdminUsers };