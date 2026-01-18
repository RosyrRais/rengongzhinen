import {
  Avatar,
  Button,
  Card,
  Divider,
  Form,
  Select,
  Spin,
  TabPane,
  Tabs,
  Toast,
  Typography,
  Upload,
} from '@douyinfe/semi-ui';
import { Helmet } from '@modern-js/runtime/head';
import { useNavigate } from '@modern-js/runtime/router';
import { useState, useEffect, useRef } from 'react';
import { useProfile, useUpdateProfile } from './hook';

const { Title, Text } = Typography;

const ProfilePage = (): JSX.Element => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const formRef = useRef<any>();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [navigate]);

  const { userInfo, loading: profileLoading, refetch: refetchUserInfo } = useProfile();
  const { updateProfile } = useUpdateProfile();

  // 当userInfo变化时，将数据载入表单
  useEffect(() => {
    // if (userInfo && formRef.current) {
      // 使用Form的setFieldsValue方法
      formRef.current.setValues(userInfo);
    // }
  }, [userInfo, loading]);

  const handleInfoSubmit = async (values: any) => {
    setLoading(true);
    try {
      await updateProfile(values);
      await refetchUserInfo();
      // 更新表单数据
      if (formRef.current) {
        formRef.current.setValues(values);
      }
      Toast.success('个人信息更新成功！');
    } catch (error) {
      Toast.error('个人信息更新失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = (values: any) => {
    console.log('修改密码:', values);
    setPasswordLoading(true);

    // 模拟API请求
    setTimeout(() => {
      setPasswordLoading(false);
      Toast.success('密码修改成功！');
    }, 1000);
  };

  const handleAvatarChange = (fileList: any) => {
    console.log('头像上传:', fileList);
    Toast.success('头像上传成功！');
  };

  // if(loading) {
  //     return (
  //   <div className="min-h-full bg-gray-50 p-6">
  //     <Helmet>
  //       <title>个人中心 - 文本识别系统</title>
  //     </Helmet>

  //     <div className="max-w-4xl mx-auto">
  //       {/* 页面标题 */}
  //       <div className="mb-6">
  //         <Title heading={2} className="text-gray-800">
  //           个人中心
  //         </Title>
  //         <Text type="tertiary">管理您的个人信息和账户设置</Text>
  //       </div>

  //       <div className='flex justify-center items-center h-64'>
  //         <Spin size='large' />
  //       </div>

  //     </div>
  //   </div>
  // );
  // }

  return (
    <div className="min-h-full bg-gray-50 p-6">
      <Helmet>
        <title>个人中心 - 文本识别系统</title>
      </Helmet>

      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-6">
          <Title heading={2} className="text-gray-800">
            个人中心
          </Title>
          <Text type="tertiary">管理您的个人信息和账户设置</Text>
        </div>

        {/* 用户信息卡片 */}
        <Card className="mb-6 shadow-sm">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Avatar
                size="large"
                style={{ width: 80, height: 80 }}
                className="bg-blue-500"
              >
                {userInfo?.realName?.charAt(0) || 'N'}
              </Avatar>
              <Upload
                action=""
                accept="image/*"
                showUploadList={false}
                onChange={handleAvatarChange}
                className="absolute -bottom-2 -right-2"
              >
                <Button
                  size="small"
                  icon="📷"
                  className="rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md"
                />
              </Upload>
            </div>

            <div className="flex-1">
              <Title heading={4} className="mb-1">
                {userInfo?.realName || 'N/A'}
              </Title>
              <Text type="tertiary" className="block mb-1">
                @{userInfo?.username || 'N/A'}
              </Text>
              <Text type="tertiary" size="small">
                {userInfo?.department || 'N/A'} · {userInfo?.position || 'N/A'}
              </Text>
            </div>

            <Button type="primary" onClick={() => navigate('/')}>
              返回首页
            </Button>
          </div>
        </Card>

        {/* 设置选项卡 */}
        <Card className="shadow-sm">
          <Tabs type="line">
            <TabPane tab="个人信息" itemKey="info">
              <div className="pt-4">
                <Form
                  className="max-w-2xl"
                  key="infoForm"
                  ref={formRef.current}
                  onSubmit={handleInfoSubmit}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Form.Input
                      field="realName"
                      label="真实姓名"
                      placeholder="请输入真实姓名"
                      rules={[{ required: true, message: '请输入真实姓名' }]}
                    />

                    <Form.Input
                      field="username"
                      label="用户名"
                      placeholder="请输入用户名"
                      rules={[{ required: true, message: '请输入用户名' }]}
                    />

                    <Form.Input
                      field="email"
                      label="邮箱地址"
                      placeholder="请输入邮箱地址"
                      rules={[
                        { required: true, message: '请输入邮箱地址' },
                        { type: 'email', message: '请输入有效的邮箱地址' },
                      ]}
                    />

                    <Form.Input
                      field="phone"
                      label="手机号码"
                      placeholder="请输入手机号码"
                      rules={[{ required: true, message: '请输入手机号码' }]}
                    />

                    <Form.Input
                      field="department"
                      label="所属部门"
                      placeholder="请输入所属部门"
                    />

                    <Form.Input
                      field="position"
                      label="职位"
                      placeholder="请输入职位"
                    />

                    <Form.Select
                      field="gender"
                      label="性别"
                      placeholder="请选择性别"
                      style={{ width: '100%' }}
                    >
                      <Select.Option value="male">男</Select.Option>
                      <Select.Option value="female">女</Select.Option>
                      <Select.Option value="other">其他</Select.Option>
                    </Form.Select>

                    <Form.DatePicker
                      field="birthday"
                      label="出生日期"
                      placeholder="请选择出生日期"
                      style={{ width: '100%' }}
                    />
                  </div>

                  <Form.TextArea
                    field="bio"
                    label="个人简介"
                    placeholder="请输入个人简介"
                    rows={3}
                    className="mt-6"
                    maxCount={200}
                  />

                  <Divider />

                  <div className="flex justify-end space-x-4">
                    <Button type="primary" loading={loading} htmlType="submit">
                      {loading ? '保存中...' : '保存更改'}
                    </Button>
                  </div>
                </Form>
              </div>
            </TabPane>

            <TabPane tab="账户安全" itemKey="security">
              <div className="pt-4">
                <div className="max-w-md">
                  <Title heading={5} className="mb-4">
                    修改密码
                  </Title>
                  <Text type="tertiary" className="block mb-6">
                    为了账户安全，请定期更改您的密码
                  </Text>

                  <Form onSubmit={handlePasswordSubmit}>
                    <Form.Input
                      field="currentPassword"
                      label="当前密码"
                      placeholder="请输入当前密码"
                      mode="password"
                      rules={[{ required: true, message: '请输入当前密码' }]}
                    />

                    <Form.Input
                      field="newPassword"
                      label="新密码"
                      placeholder="请输入新密码"
                      mode="password"
                      rules={[
                        { required: true, message: '请输入新密码' },
                        { min: 6, message: '密码长度至少6位' },
                      ]}
                    />

                    <Form.Input
                      field="confirmPassword"
                      label="确认新密码"
                      placeholder="请再次输入新密码"
                      mode="password"
                      rules={[{ required: true, message: '请确认新密码' }]}
                    />

                    <Divider />

                    <Button
                      htmlType="submit"
                      type="primary"
                      loading={passwordLoading}
                      block
                    >
                      {passwordLoading ? '修改中...' : '修改密码'}
                    </Button>
                  </Form>
                </div>

                <Divider className="my-8" />

                {/* 其他安全设置 */}
                <div>
                  <Title heading={5} className="mb-4">
                    其他安全设置
                  </Title>

                  <div className="space-y-4 max-w-lg">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <Text strong>两步验证</Text>
                        <Text type="tertiary" size="small" className="block">
                          通过手机短信验证码增强账户安全
                        </Text>
                      </div>
                      <Button size="small">设置</Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <Text strong>登录设备管理</Text>
                        <Text type="tertiary" size="small" className="block">
                          查看和管理您的登录设备
                        </Text>
                      </div>
                      <Button size="small">查看</Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                      <div>
                        <Text strong className="text-red-600">
                          注销账户
                        </Text>
                        <Text type="tertiary" size="small" className="block">
                          永久删除您的账户和所有数据
                        </Text>
                      </div>
                      <Button size="small" type="danger" theme="borderless">
                        注销
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabPane>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
