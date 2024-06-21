import {useEffect, useState} from 'react';
import './roleManage.scss';
import axios from "axios";
import { BASE_URL } from '../../../common/axios.jsx';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import {message, Modal,Form, Switch,Table} from 'antd';

const RoleManage = () => {

    const [role_list, setRole_list] = useState(null);
    //引入message
    const [messageApi, contextHolder] = message.useMessage();
    // //编辑用户
    // const [isEditVisible, setIsEditVisible] = useState(false);
    // const [editRecord, setEditRecord] = useState(null);
    //编辑角色
    const [isRoleVisible, setIsRoleVisible] = useState(false);
    //form数据
    // const [form] = Form.useForm(); //编辑用户信息
    const [role_form] = Form.useForm(); //编辑用户角色
    //当前选中的用户id
    const [current_role_id, setCurrentRoleId] = useState(null);

    

    // useEffect(() => {
    //     console.log('user_list:',role_list);
    // },[role_list]);

    const fetchdata = () => {
        // 发送 GET 请求
        console.log('调用fetchdata函数');
        axios({
            method: 'get',
            url: BASE_URL+'v1/getRolePermission', //引入
            params: {
                u_id: sessionStorage.getItem('u_id'),
                u_password: sessionStorage.getItem('u_password'),
            }
        }).then(response => {
            // 请求成功时的处理逻辑
            if(response.data.success){
                console.log('获取角色权限列表成功:', response.data.data);
                // 写一个for循环将response.data.data(r_id,r_name,p_id,p_name)转换为(r_id,r_name,p_1,p_2,p_3,p_4)
                //如果存在(r_id=1,r_name=用户,p_id=1)(r_id=1,r_name=用户,p_id=2),则 新数组含有(1,用户,p_1=1,p_2=1,p_3=0,p_4=0)
                let transformedData = response.data.data.reduce((acc, curr) => {
                    // 查找是否已经存在相同r_id的对象
                    let existingObj = acc.find(item => item.r_id === curr.r_id);

                    if (existingObj) {
                        // 如果存在，更新对应的权限
                        existingObj[`p_${curr.p_id}`] = 1;
                    } else {
                        // 如果不存在，创建新的对象并添加到数组中
                        let newObj = {
                            r_id: curr.r_id,
                            r_name: curr.r_name,
                            p_1: 0,
                            p_2: 0,
                            p_3: 0,
                            p_4: 0,
                            [`p_${curr.p_id}`]: 1
                        };
                        acc.push(newObj);
                    }

                    return acc;
                }, []);

                console.log("transformedData: ",transformedData);

                // role_list
                setRole_list(transformedData);
                console.log('user_list: ',role_list);
            }else{
                messageApi.open({
                    type: 'error',
                    content: '获取用户列表失败: '+response.data.errMsg,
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
    };

    useEffect(() => {
        fetchdata();
    },[]);

    const columns = [
        {
            title: '角色',
            dataIndex: 'r_name',
            key: 'r_name',
        },
        {
            title: '博客常规权限',
            dataIndex: 'p_1',
            key: 'p_1',
            render: (value) => value === 1 ? <CheckOutlined /> : <CloseOutlined />
        },
        {
            title: '个人信息修改权限',
            dataIndex: 'p_2',
            key: 'p_2',
            render: (value) => value === 1 ? <CheckOutlined /> : <CloseOutlined />
        },
        {
            title: '全体信息修改权限',
            dataIndex: 'p_3',
            key: 'p_3',
            render: (value) => value === 1 ? <CheckOutlined /> : <CloseOutlined />
        },
        {
            title: '超级管理员权限',
            dataIndex: 'p_4',
            key: 'p_4',
            render: (value) => value === 1 ? <CheckOutlined /> : <CloseOutlined />
        },
        {
            title: '操作',
            dataIndex: '',
            key: 'x',
            render: (record) => (
                <div>
                    <a  onClick={() => edit_role(record)}>修改</a>
                </div>
            ),
        },
    ];


    const edit_role = (record) => {
        console.log('edit_role',record);
        setCurrentRoleId(record.r_id);
        console.log('p_1: ',record.p_1===1, 'p_2: ',record.p_2===1, 'p_3: ',record.p_3===1, 'p_4: ',record.p_4===1);
        role_form.setFieldsValue({
            p_1: record.p_1 ===1,
            p_2: record.p_2 ===1,
            p_3: record.p_3 ===1,
            p_4: record.p_4 ===1
        });
        setIsRoleVisible(true);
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
        console.log('current_role_id:', current_role_id);

        let permission_array = [];
        if(values.p_1){
            permission_array.push(1);
        }
        if(values.p_2){
            permission_array.push(2);
        }
        if(values.p_3){
            permission_array.push(3);
        }
        if(values.p_4){
            permission_array.push(4);
        }

        console.log('permission_array:', permission_array);

        axios({
            method: 'put',
            url: BASE_URL+'v1/modifyRolePerrmission',
            data: {
                u_self_id: sessionStorage.getItem('u_id'),
                u_self_password: sessionStorage.getItem('u_password'),
                rr_id: current_role_id,
                p_id_list: permission_array
            }
        }).then(response => {
            if(response.data.success){
                messageApi.open({
                    type: 'success',
                    content: '修改角色权限成功',
                });
                console.log('修改成功:', response);
                fetchdata();
            }else{
                messageApi.open({
                    type: 'error',
                    content: '修改角色权限失败: '+response.data.errMsg,
                });
                console.error('修改失败:', response.data.errMsg);
            }
        }).catch(error => {
            messageApi.open({
                type: 'error',
                content: '修改角色权限失败',
            });
            console.error('修改出错:', error);
        });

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
                dataSource={role_list}
                locale={{ emptyText: '没有数据' }}
            />


            <Modal title="修改角色权限" visible={isRoleVisible} onOk={handleRoleOk} onCancel={handleRoleCancel}>
                <Form form={role_form} onFinish={handleRoleFinish}>
                    <Form.Item label="博客常规权限" name="p_1">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            style={{ marginLeft: 16 }}
                            onChange={handleRoleChange('p_1')}
                        />
                    </Form.Item>
                    <Form.Item label="用户信息修改权限" name="p_2">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            onChange={handleRoleChange('p_2')}
                        />
                    </Form.Item>
                    <Form.Item label="全体用户信息权限" name="p_3">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            onChange={handleRoleChange('p_3')}
                        />
                    </Form.Item>
                    <Form.Item label="超级管理员权限" name="p_4">
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            disabled={true}
                            onChange={handleRoleChange('p_4')}
                        />
                    </Form.Item>
                </Form>
            </Modal>


        </>

    );
};

export default RoleManage;