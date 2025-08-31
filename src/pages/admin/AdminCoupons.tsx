import { useState, useMemo } from 'react';
import { Plus, Search, Download, MoreHorizontal, Edit, Trash2, Copy, BarChart3, Users, DollarSign, TrendingUp, Tag, Percent, Clock, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Dropdown } from '@/components/ui/Dropdown';
import { Pagination } from '@/components/ui/Pagination';
import { Checkbox } from '@/components/ui/Checkbox';
import { formatPrice, formatDate } from '@/utils/format';
import type { Coupon, CouponType, CouponStatus } from '@/types';

// Mock data for coupons
const mockCoupons: Coupon[] = [
  {
    _id: '1',
    code: 'WELCOME20',
    name: 'Welcome Discount',
    description: 'Welcome discount for new customers',
    type: 'percentage' as CouponType,
    value: 20,
    maxUses: 1000,
    usedCount: 245,
    maxUsesPerUser: 1,
    isActive: true,
    status: 'active' as CouponStatus,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    restrictions: {
      minOrderValue: 50,
      maxOrderValue: undefined,
      applicableCategories: ['electronics', 'fashion'],
      applicableProducts: [],
      excludedCategories: [],
      excludedProducts: [],
      firstTimeUser: true,
      limitPerUser: 1
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    _id: '2',
    code: 'SAVE50',
    name: 'Fixed Discount',
    description: 'Fixed $50 discount on orders over $200',
    type: 'fixed' as CouponType,
    value: 50,
    maxUses: 500,
    usedCount: 123,
    maxUsesPerUser: 2,
    isActive: true,
    status: 'active' as CouponStatus,
    startDate: '2024-02-01T00:00:00Z',
    endDate: '2024-06-30T23:59:59Z',
    restrictions: {
      minOrderValue: 200,
      applicableProducts: ['prod1', 'prod2'],
      firstTimeUser: false,
      limitPerUser: 2
    },
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  },
  {
    _id: '3',
    code: 'FREESHIP',
    name: 'Free Shipping',
    description: 'Free shipping on all orders',
    type: 'free_shipping' as CouponType,
    value: 0,
    maxUses: undefined,
    usedCount: 567,
    maxUsesPerUser: undefined,
    isActive: true,
    status: 'active' as CouponStatus,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    restrictions: {
      minOrderValue: 25,
      firstTimeUser: false
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-01T00:00:00Z'
  },
  {
    _id: '4',
    code: 'EXPIRED10',
    name: 'Expired Coupon',
    description: 'This coupon has expired',
    type: 'percentage' as CouponType,
    value: 10,
    maxUses: 100,
    usedCount: 45,
    maxUsesPerUser: 1,
    isActive: false,
    status: 'expired' as CouponStatus,
    startDate: '2023-12-01T00:00:00Z',
    endDate: '2023-12-31T23:59:59Z',
    restrictions: {
      minOrderValue: 30,
      firstTimeUser: false,
      limitPerUser: 1
    },
    createdAt: '2023-12-01T00:00:00Z',
    updatedAt: '2023-12-01T00:00:00Z'
  }
];

const statusOptions = [
  { value: '', label: 'All Statuses' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'expired', label: 'Expired' },
  { value: 'used_up', label: 'Used Up' }
];

const typeOptions = [
  { value: '', label: 'All Types' },
  { value: 'percentage', label: 'Percentage' },
  { value: 'fixed', label: 'Fixed Amount' },
  { value: 'free_shipping', label: 'Free Shipping' }
];

export default function AdminCoupons() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selectedCoupons, setSelectedCoupons] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [couponToDelete, setCouponToDelete] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortBy] = useState<'name' | 'code' | 'createdAt' | 'usedCount'>('createdAt');
  const [sortOrder] = useState<'asc' | 'desc'>('desc');

  // Filter and sort coupons
  const filteredCoupons = useMemo(() => {
    let filtered = mockCoupons.filter(coupon => {
      const matchesSearch = coupon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          coupon.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (coupon.description || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || coupon.status === statusFilter;
      const matchesType = !typeFilter || coupon.type === typeFilter;
      
      return matchesSearch && matchesStatus && matchesType;
    });

    // Sort
    filtered.sort((a, b) => {
      let aValue: any = a[sortBy];
      let bValue: any = b[sortBy];
      
      if (sortBy === 'createdAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [searchTerm, statusFilter, typeFilter, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredCoupons.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCoupons = filteredCoupons.slice(startIndex, startIndex + itemsPerPage);

  // Statistics
  const stats = useMemo(() => {
    const activeCoupons = mockCoupons.filter(c => c.status === 'active').length;
    const totalUsage = mockCoupons.reduce((sum, c) => sum + c.usedCount, 0);
    const totalSavings = mockCoupons.reduce((sum, c) => {
      if (c.type === 'percentage') {
        // Estimate savings for percentage coupons
        return sum + (c.usedCount * (c.value * 2)); // Rough estimate
      } else if (c.type === 'fixed') {
        return sum + (c.usedCount * c.value);
      }
      return sum + (c.usedCount * 15); // Estimate for free shipping
    }, 0);
    const expiringCoupons = mockCoupons.filter(c => {
      const endDate = new Date(c.endDate);
      const oneWeekFromNow = new Date();
      oneWeekFromNow.setDate(oneWeekFromNow.getDate() + 7);
      return endDate <= oneWeekFromNow && c.status === 'active';
    }).length;

    return {
      totalCoupons: mockCoupons.length,
      activeCoupons,
      totalUsage,
      totalSavings,
      expiringCoupons
    };
  }, []);

  const handleSelectCoupon = (couponId: string) => {
    setSelectedCoupons(prev => 
      prev.includes(couponId) 
        ? prev.filter(id => id !== couponId)
        : [...prev, couponId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCoupons.length === paginatedCoupons.length) {
      setSelectedCoupons([]);
    } else {
      setSelectedCoupons(paginatedCoupons.map(c => c._id));
    }
  };

  const handleDeleteCoupon = (couponId: string) => {
    setCouponToDelete(couponId);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (couponToDelete) {
      // Handle delete logic here
      console.log('Deleting coupon:', couponToDelete);
    }
    setShowDeleteModal(false);
    setCouponToDelete(null);
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk ${action} for coupons:`, selectedCoupons);
    setSelectedCoupons([]);
  };

  const getStatusBadge = (status: CouponStatus) => {
    const variants: Record<CouponStatus, 'success' | 'secondary' | 'destructive' | 'outline'> = {
      'active': 'success',
      'inactive': 'secondary', 
      'expired': 'destructive',
      'used_up': 'outline'
    };

    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const getTypeBadge = (type: CouponType) => {
    const icons: Record<CouponType, React.ReactElement> = {
      'percentage': <Percent className="w-3 h-3" />,
      'fixed': <DollarSign className="w-3 h-3" />,
      'free_shipping': <Target className="w-3 h-3" />
    };

    return (
      <Badge variant="outline" className="flex items-center gap-1">
        {icons[type]}
        {type.replace('_', ' ')}
      </Badge>
    );
  };

  const getCouponActions = (coupon: Coupon) => [
    {
      key: 'edit',
      value: 'edit',
      label: 'Edit',
      icon: <Edit className="w-4 h-4" />,
      onClick: () => console.log('Edit coupon:', coupon._id)
    },
    {
      key: 'duplicate',
      value: 'duplicate',
      label: 'Duplicate',
      icon: <Copy className="w-4 h-4" />,
      onClick: () => console.log('Duplicate coupon:', coupon._id)
    },
    {
      key: 'analytics',
      value: 'analytics',
      label: 'View Analytics',
      icon: <BarChart3 className="w-4 h-4" />,
      onClick: () => console.log('View analytics:', coupon._id)
    },
    {
      key: 'delete',
      value: 'delete',
      label: 'Delete',
      icon: <Trash2 className="w-4 h-4" />,
      onClick: () => handleDeleteCoupon(coupon._id),
      destructive: true
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Coupon Management</h1>
          <p className="text-gray-600 mt-1">Create and manage promotional coupons</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Coupon
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Coupons</p>
              <p className="text-2xl font-bold">{stats.totalCoupons}</p>
            </div>
            <Tag className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Coupons</p>
              <p className="text-2xl font-bold text-green-600">{stats.activeCoupons}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Usage</p>
              <p className="text-2xl font-bold">{stats.totalUsage.toLocaleString()}</p>
            </div>
            <Users className="w-8 h-8 text-purple-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Savings</p>
              <p className="text-2xl font-bold">{formatPrice(stats.totalSavings)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Expiring Soon</p>
              <p className="text-2xl font-bold text-orange-600">{stats.expiringCoupons}</p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search coupons by name, code, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={statusOptions}
              placeholder="Filter by status"
            />
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={typeOptions}
              placeholder="Filter by type"
            />
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {selectedCoupons.length > 0 && (
          <div className="flex items-center gap-2 mt-4 p-2 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium">
              {selectedCoupons.length} coupon(s) selected
            </span>
            <Button size="sm" variant="outline" onClick={() => handleBulkAction('activate')}>
              Activate
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleBulkAction('deactivate')}>
              Deactivate
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleBulkAction('delete')}>
              Delete
            </Button>
          </div>
        )}
      </Card>

      {/* Coupons Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left p-4">
                  <Checkbox
                    checked={selectedCoupons.length === paginatedCoupons.length && paginatedCoupons.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="text-left p-4 font-medium">Code</th>
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Type</th>
                <th className="text-left p-4 font-medium">Value</th>
                <th className="text-left p-4 font-medium">Usage</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Expires</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCoupons.map((coupon) => (
                <tr key={coupon._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <Checkbox
                      checked={selectedCoupons.includes(coupon._id)}
                      onChange={() => handleSelectCoupon(coupon._id)}
                    />
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{coupon.code}</div>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{coupon.name}</div>
                      <div className="text-sm text-gray-600">{coupon.description}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getTypeBadge(coupon.type)}
                  </td>
                  <td className="p-4">
                    <div className="font-medium">
                      {coupon.type === 'percentage' ? `${coupon.value}%` :
                       coupon.type === 'fixed' ? formatPrice(coupon.value) :
                       'Free Shipping'}
                    </div>
                    {coupon.restrictions?.minOrderValue && coupon.restrictions.minOrderValue > 0 && (
                      <div className="text-sm text-gray-600">
                        Min: {formatPrice(coupon.restrictions.minOrderValue)}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{coupon.usedCount.toLocaleString()}</div>
                    {coupon.maxUses && (
                      <div className="text-sm text-gray-600">
                        / {coupon.maxUses.toLocaleString()} limit
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    {getStatusBadge(coupon.status)}
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      {formatDate(coupon.endDate)}
                    </div>
                  </td>
                  <td className="p-4">
                    <Dropdown
                      trigger={
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      }
                      items={getCouponActions(coupon)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedCoupons.length === 0 && (
          <div className="text-center py-12">
            <Tag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No coupons found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter || typeFilter
                ? 'Try adjusting your search or filter criteria.'
                : 'Create your first coupon to get started.'}
            </p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Coupon
            </Button>
          </div>
        )}
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Coupon"
      >
        <div className="space-y-4">
          <p>Are you sure you want to delete this coupon? This action cannot be undone.</p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}