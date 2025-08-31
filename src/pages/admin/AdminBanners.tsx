import { useState, useMemo } from 'react';
import { Plus, Search, Download, MoreHorizontal, Edit, Trash2, Copy, BarChart3, Eye, EyeOff, Image, MapPin, Calendar, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Dropdown } from '@/components/ui/Dropdown';
import { Pagination } from '@/components/ui/Pagination';
import { Checkbox } from '@/components/ui/Checkbox';
import { formatDate } from '@/utils/format';
import type { Banner, BannerPosition, BannerType } from '@/types';

// Mock data for banners
const mockBanners: Banner[] = [
  {
    _id: '1',
    title: 'Summer Sale 2024',
    description: 'Get up to 50% off on summer essentials',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400',
    linkUrl: '/collections/summer-sale',
    position: 'hero' as BannerPosition,
    type: 'image' as BannerType,
    target: '_self',
    isActive: true,
    order: 1,
    startDate: '2024-06-01T00:00:00Z',
    endDate: '2024-08-31T23:59:59Z',
    targetAudience: ['all'],
    clicks: 1250,
    impressions: 15000,
    clickThroughRate: 8.33,
    createdAt: '2024-05-15T00:00:00Z',
    updatedAt: '2024-06-01T00:00:00Z'
  },
  {
    _id: '2',
    title: 'New Electronics Collection',
    description: 'Discover the latest gadgets and electronics',
    imageUrl: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=300',
    linkUrl: '/categories/electronics',
    position: 'sidebar' as BannerPosition,
    type: 'image' as BannerType,
    target: '_self',
    isActive: true,
    order: 1,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    targetAudience: ['electronics'],
    clicks: 890,
    impressions: 12000,
    clickThroughRate: 7.42,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  },
  {
    _id: '3',
    title: 'Flash Sale - Limited Time',
    description: '24-hour flash sale on selected items',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=200',
    linkUrl: '/flash-sale',
    position: 'featured' as BannerPosition,
    type: 'image' as BannerType,
    target: '_self',
    isActive: false,
    order: 1,
    startDate: '2024-07-15T00:00:00Z',
    endDate: '2024-07-16T23:59:59Z',
    targetAudience: ['all'],
    clicks: 2100,
    impressions: 25000,
    clickThroughRate: 8.4,
    createdAt: '2024-07-14T00:00:00Z',
    updatedAt: '2024-07-16T00:00:00Z'
  },
  {
    _id: '4',
    title: 'Free Shipping Weekend',
    description: 'Free shipping on all orders this weekend',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400',
    linkUrl: '/shipping-info',
    position: 'footer' as BannerPosition,
    type: 'image' as BannerType,
    target: '_self',
    isActive: true,
    order: 2,
    startDate: '2024-08-01T00:00:00Z',
    endDate: '2024-08-31T23:59:59Z',
    targetAudience: ['returning_customers'],
    clicks: 567,
    impressions: 8500,
    clickThroughRate: 6.67,
    createdAt: '2024-07-25T00:00:00Z',
    updatedAt: '2024-08-01T00:00:00Z'
  }
];

const positionOptions = [
  { value: '', label: 'All Positions' },
  { value: 'hero', label: 'Hero Section' },
  { value: 'featured', label: 'Featured' },
  { value: 'sidebar', label: 'Sidebar' },
  { value: 'footer', label: 'Footer' },
  { value: 'popup', label: 'Popup' },
  { value: 'category', label: 'Category Page' }
];

const typeOptions = [
  { value: '', label: 'All Types' },
  { value: 'image', label: 'Image' },
  { value: 'video', label: 'Video' },
  { value: 'carousel', label: 'Carousel' },
  { value: 'text', label: 'Text' }
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' }
];

export default function AdminBanners() {
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedBanners, setSelectedBanners] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [bannerToDelete, setBannerToDelete] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Filter banners
  const filteredBanners = useMemo(() => {
    let filtered = mockBanners.filter(banner => {
      const matchesSearch = banner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (banner.description || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPosition = !positionFilter || banner.position === positionFilter;
      const matchesType = !typeFilter || banner.type === typeFilter;
      const matchesStatus = !statusFilter || (statusFilter === 'active' ? banner.isActive : !banner.isActive);
      
      return matchesSearch && matchesPosition && matchesType && matchesStatus;
    });

    // Sort by display order and creation date
    filtered.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return filtered;
  }, [searchTerm, positionFilter, typeFilter, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredBanners.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBanners = filteredBanners.slice(startIndex, startIndex + itemsPerPage);

  // Statistics
  const stats = useMemo(() => {
    const activeBanners = mockBanners.filter(b => b.isActive).length;
    const totalClicks = mockBanners.reduce((sum, b) => sum + (b.clicks || 0), 0);
    const totalImpressions = mockBanners.reduce((sum, b) => sum + (b.impressions || 0), 0);
    const avgConversionRate = mockBanners.reduce((sum, b) => sum + (b.clickThroughRate || 0), 0) / mockBanners.length;
    const expiringBanners = mockBanners.filter(b => {
      if (!b.endDate) return false;
      const endDate = new Date(b.endDate);
      const oneWeekFromNow = new Date();
      oneWeekFromNow.setDate(oneWeekFromNow.getDate() + 7);
      return endDate <= oneWeekFromNow && b.isActive;
    }).length;

    return {
      totalBanners: mockBanners.length,
      activeBanners,
      totalClicks,
      totalImpressions,
      avgConversionRate,
      expiringBanners
    };
  }, []);

  const handleSelectBanner = (bannerId: string) => {
    setSelectedBanners(prev => 
      prev.includes(bannerId) 
        ? prev.filter(id => id !== bannerId)
        : [...prev, bannerId]
    );
  };

  const handleSelectAll = () => {
    if (selectedBanners.length === paginatedBanners.length) {
      setSelectedBanners([]);
    } else {
      setSelectedBanners(paginatedBanners.map(b => b._id));
    }
  };

  const handleDeleteBanner = (bannerId: string) => {
    setBannerToDelete(bannerId);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (bannerToDelete) {
      console.log('Deleting banner:', bannerToDelete);
    }
    setShowDeleteModal(false);
    setBannerToDelete(null);
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk ${action} for banners:`, selectedBanners);
    setSelectedBanners([]);
  };

  const getStatusBadge = (isActive: boolean) => {
    return (
      <Badge variant={isActive ? 'success' : 'secondary'}>
        {isActive ? 'Active' : 'Inactive'}
      </Badge>
    );
  };

  const getPositionBadge = (position: BannerPosition) => {
    const colors: Record<BannerPosition, string> = {
      'hero': 'bg-purple-100 text-purple-800',
      'featured': 'bg-blue-100 text-blue-800',
      'sidebar': 'bg-green-100 text-green-800',
      'footer': 'bg-yellow-100 text-yellow-800',
      'popup': 'bg-red-100 text-red-800',
      'category': 'bg-indigo-100 text-indigo-800'
    };

    return (
      <Badge variant="outline" className={colors[position]}>
        <MapPin className="w-3 h-3 mr-1" />
        {position}
      </Badge>
    );
  };

  const getTypeBadge = (type: BannerType) => {
    const icons: Record<BannerType, React.ReactElement> = {
      'image': <Image className="w-3 h-3" />,
      'video': <Target className="w-3 h-3" />,
      'carousel': <Calendar className="w-3 h-3" />,
      'text': <Eye className="w-3 h-3" />
    };

    return (
      <Badge variant="outline" className="flex items-center gap-1">
        {icons[type]}
        {type.replace('_', ' ')}
      </Badge>
    );
  };

  const getBannerActions = (banner: Banner) => [
    {
      key: 'edit',
      value: 'edit',
      label: 'Edit',
      icon: <Edit className="w-4 h-4" />,
      onClick: () => console.log('Edit banner:', banner._id)
    },
    {
      key: 'duplicate',
      value: 'duplicate',
      label: 'Duplicate',
      icon: <Copy className="w-4 h-4" />,
      onClick: () => console.log('Duplicate banner:', banner._id)
    },
    {
      key: 'toggle',
      value: 'toggle',
      label: banner.isActive ? 'Deactivate' : 'Activate',
      icon: banner.isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />,
      onClick: () => console.log('Toggle banner:', banner._id)
    },
    {
      key: 'analytics',
      value: 'analytics',
      label: 'View Analytics',
      icon: <BarChart3 className="w-4 h-4" />,
      onClick: () => console.log('View analytics:', banner._id)
    },
    {
      key: 'delete',
      value: 'delete',
      label: 'Delete',
      icon: <Trash2 className="w-4 h-4" />,
      onClick: () => handleDeleteBanner(banner._id),
      destructive: true
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Banner Management</h1>
          <p className="text-gray-600 mt-1">Create and manage promotional banners</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Banner
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Banners</p>
              <p className="text-2xl font-bold">{stats.totalBanners}</p>
            </div>
            <Image className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Banners</p>
              <p className="text-2xl font-bold text-green-600">{stats.activeBanners}</p>
            </div>
            <Eye className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Clicks</p>
              <p className="text-2xl font-bold">{stats.totalClicks.toLocaleString()}</p>
            </div>
            <Target className="w-8 h-8 text-purple-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Impressions</p>
              <p className="text-2xl font-bold">{stats.totalImpressions.toLocaleString()}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-orange-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. CTR</p>
              <p className="text-2xl font-bold">{stats.avgConversionRate.toFixed(1)}%</p>
            </div>
            <Calendar className="w-8 h-8 text-indigo-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Expiring Soon</p>
              <p className="text-2xl font-bold text-orange-600">{stats.expiringBanners}</p>
            </div>
            <Calendar className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search banners by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Select
              value={positionFilter}
              onChange={(e) => setPositionFilter(e.target.value)}
              options={positionOptions}
              placeholder="Filter by position"
            />
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={typeOptions}
              placeholder="Filter by type"
            />
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={statusOptions}
              placeholder="Filter by status"
            />
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {selectedBanners.length > 0 && (
          <div className="flex items-center gap-2 mt-4 p-2 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium">
              {selectedBanners.length} banner(s) selected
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

      {/* Banners Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left p-4">
                  <Checkbox
                    checked={selectedBanners.length === paginatedBanners.length && paginatedBanners.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="text-left p-4 font-medium">Banner</th>
                <th className="text-left p-4 font-medium">Position</th>
                <th className="text-left p-4 font-medium">Type</th>
                <th className="text-left p-4 font-medium">Performance</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Schedule</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedBanners.map((banner) => (
                <tr key={banner._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <Checkbox
                      checked={selectedBanners.includes(banner._id)}
                      onChange={() => handleSelectBanner(banner._id)}
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={banner.imageUrl}
                        alt={banner.title}
                        className="w-16 h-10 object-cover rounded"
                      />
                      <div>
                        <div className="font-medium">{banner.title}</div>
                        <div className="text-sm text-gray-600">{banner.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getPositionBadge(banner.position)}
                  </td>
                  <td className="p-4">
                    {getTypeBadge(banner.type)}
                  </td>
                  <td className="p-4">
                    <div className="text-sm space-y-1">
                      <div>Clicks: <span className="font-medium">{(banner.clicks || 0).toLocaleString()}</span></div>
                      <div>Impressions: <span className="font-medium">{(banner.impressions || 0).toLocaleString()}</span></div>
                      <div>CTR: <span className="font-medium">{(banner.clickThroughRate || 0).toFixed(1)}%</span></div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(banner.isActive)}
                  </td>
                  <td className="p-4">
                    <div className="text-sm space-y-1">
                      <div>Start: {banner.startDate ? formatDate(banner.startDate) : 'N/A'}</div>
                      <div>End: {banner.endDate ? formatDate(banner.endDate) : 'N/A'}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <Dropdown
                      trigger={
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      }
                      items={getBannerActions(banner)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedBanners.length === 0 && (
          <div className="text-center py-12">
            <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No banners found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || positionFilter || typeFilter || statusFilter
                ? 'Try adjusting your search or filter criteria.'
                : 'Create your first banner to get started.'}
            </p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Banner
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
        title="Delete Banner"
      >
        <div className="space-y-4">
          <p>Are you sure you want to delete this banner? This action cannot be undone.</p>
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