import { useEffect, useState, useCallback } from 'react';
import './userManage.scss';
import axios from "axios";
import { BASE_URL } from '../../../common/axios.jsx';
import { message, Modal, Form, Input, Select, Table } from 'antd';

const UserManage = () => {
    // useState钩子函数:初始渲染时设定count为0 并负责后续的更新
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(5);
    const [total_num, setTotalNum] = useState(5);
    const [user_list, setUser_list] = useState(null);
    //引入message
    const [messageApi, contextHolder] = message.useMessage();
    const [isEditVisible, setIsEditVisible] = useState(false);
    const [editRecord, setEditRecord] = useState(null);
    //form数据
    const [form] = Form.useForm();
   

    const fetchdata = useCallback(() => {
        // 发送 GET 请求
        console.log('调用fetchdata函数');
        console.log('page:', page, ', size:', size);
        axios({
            method: 'get',
            url: BASE_URL + 'v1/getUsers', //引入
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
                    <a onClick={() => edit_user(record)}>修改</a>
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
                    url: BASE_URL + 'v1/deleteUserByid',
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
            url: BASE_URL + 'v1/modifyUser',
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



        </>

    );
};

export default UserManage;