import { useEffect, useState, useCallback } from 'react';
import './userSuperManage.scss';
import axios from "axios";
import { BASE_URL } from '../../../common/axios.jsx';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { message, Modal, Form, Input, Select, Switch, Table } from 'antd';

const UserSuperManage = () => {
    // useState钩子函数:初始渲染时设定count为0 并负责后续的更新
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(5);
    const [total_num, setTotalNum] = useState(5);
    const [user_list, setUser_list] = useState(null);
    //引入message
    const [messageApi, contextHolder] = message.useMessage();
    //编辑用户
    const [isEditVisible, setIsEditVisible] = useState(false);
    const [editRecord, setEditRecord] = useState(null);
    //编辑角色
    const [isRoleVisible, setIsRoleVisible] = useState(false);
    //form数据
    const [form] = Form.useForm(); //编辑用户信息
    const [role_form] = Form.useForm(); //编辑用户角色
    //当前选中的用户id
    const [current_user_id, setCurrentUserId] = useState(null);

    const fetchdata = useCallback(() => {
        // 发送 GET 请求
        console.log('调用fetchdata函数');
        console.log('page:', page, ', size:', size);
        axios({
            method: 'get',
            url: BASE_URL + 'v1/getUserRole', //引入
            params: {
                u_id: sessionStorage.getItem('u_id'),
                u_password: sessionStorage.getItem('u_password'),
                page: page - 1, // 当前页数,后端从0开始,前端从1开始
                size: size // 每页显示的文章数
            }
        }).then(response => {
            // 请求成功时的处理逻辑
            if (response.data.success) {
                console.log('当前是第' + page + '页', '; 每页显示' + size + '篇文章');
                console.log('分页获取用户列表成功:', response.data);
                setUser_list(response.data.data.users);
                setTotalNum(response.data.data.totalElements);
                console.log('user_list: ', user_list);
            } else {
                messageApi.open({
                    type: 'error',
                    content: '获取用户列表失败: ' + response.data.errMsg,
                });
                console.error('获取用户列表失败:', response.data.errMsg);
            }
        }).catch(error => {
            messageApi.open({
                type: 'error',
                content: '获取用户列表失败',
            });
            console.error('分页获取用户列表失败:', error);
        });
    }, [messageApi, page, size, user_list]);

    
    useEffect(() => {
        fetchdata();
    }, [fetchdata, page, size]);

    useEffect(() => {
        console.log('user_list:', user_list);
    }, [user_list]);

    const columns = [
        {
            title: '用户ID',
            dataIndex: 'u_id',
            key: 'u_id',
        },
        {
            title: '用户名',
            dataIndex: 'u_name',
            key: 'u_name',
        },
        {
            title: '用户状态',
            dataIndex: 'u_status',
            key: 'u_status',
            render: (u_status) => {
                const statusMap = {
                    0: '正常',
                    1: '封禁',
                    // 添加更多状态映射，如果需要
                };
                return statusMap[u_status] || '未知状态';
            },
        },
        {
            title: '角色',
            dataIndex: 'r_name_array',
            key: 'r_name_array',
            render: (r_name_array) => {
                return r_name_array.join(', ');
            },
        },
        {
            title: '创建时间',
            dataIndex: 'u_createTime',
            key: 'u_createTime',
            render: (u_createTime) => {
                const date = new Date(u_createTime);
                return date.toLocaleString();
            },
        },
        {
            title: '操作',
            dataIndex: '',
            key: 'x',
            render: (record) => (
                <div>
                    <a style={{ marginRight: '10px' }} onClick={() => delete_user(record)}>删除</a>
                    <a style={{ marginRight: '10px' }} onClick={() => edit_role(record)}>修改角色</a>
                    <a onClick={() => edit_user(record)}>修改信息</a>
                </div>
            ),
        },
    ];

    const delete_user = (record) => {
        console.log('delete_user', record);
        Modal.confirm({
            title: '警告',
            content: '确定要删除此用户吗吗?',
            onOk: () => {
                axios({
                    method: 'delete',
                    url: BASE_URL + 'v1/deleteUserSuper',
                    data: {
                        u_self_id: sessionStorage.getItem('u_id'),
                        u_self_password: sessionStorage.getItem('u_password'),
                        u_id: record.u_id
                    }
                }).then(response => {
                    if (response.data.success) {
                        messageApi.open({
                            type: 'success',
                            content: '删除用户成功',
                        });
                        console.log('成功删除:', response);
                        fetchdata();
                    } else {
                        messageApi.open({
                            type: 'error',
                            content: '删除用户失败: ' + response.data.errMsg,
                        });
                        console.error('删除失败:', response.data.errMsg);
                    }
                }).catch(error => {
                    messageApi.open({
                        type: 'error',
                        content: '删除用户失败',
                    });
                    console.error('删除出错:', error);
                });
            },
        });
    };

    const edit_user = (record) => {
        console.log('edit_user', record);
        setEditRecord(record);
        form.setFieldsValue({
            u_name: record.u_name,
            u_status: record.u_status
        });
        console.log('editRecord:', editRecord);
        setIsEditVisible(true);
    };

    const edit_role = (record) => {
        console.log('edit_role', record);
        setCurrentUserId(record.u_id);
        console.log('r_name_array:', record.r_name_array, record.r_name_array.includes('用户'), record.r_name_array.includes('管理员'), record.r_name_array.includes('超级管理员'));
        role_form.setFieldsValue({
            r_user: record.r_name_array.includes('用户'),
            r_manager: record.r_name_array.includes('管理员'),
            r_supermanager: record.r_name_array.includes('超级管理员'),
            u_id: record.u_id
        });
        console.log('role_form:', role_form);
        console.log('current_user_id:', current_user_id);
        setIsRoleVisible(true);
    };

    const user_pagination = {
        current: page,
        pageSize: size,
        total: total_num,
        showSizeChanger: true,
        // showQuickJumper: true,
        pageSizeOptions: ["3", "5", "10"], // 每页数量选项
        showTotal: (total) => `共${total}个用户`,
        onChange: (page, size) => {
            console.log('page:', page, ', size:', size);
            setPage(page);
            setSize(size);
        }
    };

    const handleEditOk = () => {
        console.log('handleOk');
        form.submit();
        // 在这里处理用户的输入
        setIsEditVisible(false);
    };

    const handleEditCancel = () => {
        console.log('handleCancel');
        setIsEditVisible(false);
    };

    const handleStatusChange = (value) => {
        console.log(`selected ${value}`);
    };

    const handleFinish = (values) => {
        console.log('Form values:', values);

        axios({
            method: 'put',
            url: BASE_URL + 'v1/modifyUserSuper',
            data: {
                u_self_id: sessionStorage.getItem('u_id'),
                u_self_password: sessionStorage.getItem('u_password'),
                u_id: editRecord.u_id,
                u_name: values.u_name,
                u_status: values.u_status
            }
        }).then(response => {
            if (response.data.success) {
                messageApi.open({
                    type: 'success',
                    content: '修改用户成功',
                });
                console.log('修改成功:', response);
                fetchdata();
            } else {
                messageApi.open({
                    type: 'error',
                    content: '修改用户失败: ' + response.data.errMsg,
                });
                console.error('修改失败:', response.data.errMsg);
            }
        }).catch(error => {
            messageApi.open({
                type: 'error',
                content: '修改用户失败',
            });
            console.error('修改出错:', error);
        });

        setIsEditVisible(false);
    };


    /*
    * 修改用户角色
    * */
    const handleRoleOk = () => {
        console.log('handleOk');
        role_form.submit();
        setIsRoleVisible(false);
    };
    const handleRoleCancel = () => {
        console.log('handleCancel');
        setIsRoleVisible(false);
    };
    const handleRoleFinish = (values) => {
        console.log('Form values:', values);
        console.log('current_user_id:', current_user_id);
        // 如何获取u_id，即当前修改的项目

        let role_array = [];
        if (values.r_user) {
            role_array.push(1);
        }
        if (values.r_manager) {
            role_array.push(2);
        }
        if (values.r_supermanager) {
            role_array.push(3);
        }
        console.log('role_array:', role_array);
        if (values.r_user == false && values.r_manager == false && values.r_supermanager == false) {
            messageApi.open({
                type: 'error',
                content: '每个用户至少需要一个角色',
            });
            return;
        }
        else {
            axios({
                method: 'put',
                url: BASE_URL + 'v1/modifyUserRole',
                data: {
                    u_self_id: sessionStorage.getItem('u_id'),
                    u_self_password: sessionStorage.getItem('u_password'),
                    u_id: current_user_id,
                    r_id_list: role_array
                }
            }).then(response => {
                if (response.data.success) {
                    messageApi.open({
                        type: 'success',
                        content: '修改用户角色成功',
                    });
                    console.log('修改成功:', response);
                    fetchdata();
                } else {
                    messageApi.open({
                        type: 'error',
                        content: '修改用户角色失败: ' + response.data.errMsg,
                    });
                    console.error('修改失败:', response.data.errMsg);
                }
            }).catch(error => {
                messageApi.open({
                    type: 'error',
                    content: '修改用户角色失败',
                });
                console.error('修改出错:', error);
            });

        }
        setIsRoleVisible(false);
    };
    const handleRoleChange = (role) => (checked) => {
        console.log('handleRoleChange:', role, checked);
    };



    // if(!user_list) {
    //     return <div>Loading...</div>;
    // }
    return (
        <>
            {contextHolder}
            <Table
                columns={columns}
                dataSource={user_list}
                pagination={user_pagination}
                locale={{ emptyText: '没有数据' }}
            />

            <Modal title="编辑用户" visible={isEditVisible} onOk={handleEditOk} onCancel={handleEditCancel}>
                <Form form={form} onFinish={handleFinish}>
                    <Form.Item label="用户名" name="u_name">
                        <Input
                            defaultValue={editRecord ? editRecord.u_name : ''}
                            style={{ marginLeft: 16, width: 200 }}
                        />
                    </Form.Item>
                    <Form.Item label="用户状态" name="u_status">
                        <Select
                            defaultValue={editRecord ? (editRecord.u_status === 1 ? '封禁' : (editRecord.u_status === 0 ? '正常' : '未知')) : '未知'}
                            style={{ marginLeft: 2, width: 120 }}
                            onChange={handleStatusChange}
                            options={[
                                { value: 0, label: '正常' },
                                { value: 1, label: '封禁' },
                            ]}
                        />
                    </Form.Item>
                </Form>
            </Modal>

            <Modal title="修改用户角色" visible={isRoleVisible} onOk={handleRoleOk} onCancel={handleRoleCancel}>
                <Form form={role_form} onFinish={handleRoleFinish}>
                    <Form.Item label="普通用户" name="r_user">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            style={{ marginLeft: 16 }}
                            onChange={handleRoleChange('r_user')}
                        />
                    </Form.Item>
                    <Form.Item label="普通管理员" name="r_manager">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            onChange={handleRoleChange('r_user')}
                        />
                    </Form.Item>
                    <Form.Item label="超级管理员" name="r_supermanager">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            disabled={true}
                            onChange={handleRoleChange('r_user')}
                        />
                    </Form.Item>
                </Form>
            </Modal>


        </>

    );
};

export default UserSuperManage;