import { useState } from 'react';
import React from 'react';
import {
  IconBellRinging,
  IconDatabaseImport,
  IconLogout,
  IconSettings,
  IconSwitchHorizontal,
  IconApi
} from '@tabler/icons-react';
import { Group } from '@mantine/core';
import classes from './Navbar.module.css';
import { useNavigate } from 'react-router-dom';
import Tables from '../components/Tables';
import Notifications from '../components/Notifications';
import Settings from '../components/Settings';
import Database from '../components/Database';

const data = [
  { link: '', label: 'Database', icon: IconDatabaseImport, component: Database },
  { link: '', label: 'Faker Api', icon: IconApi, component: Tables },
  { link: '', label: 'Notifications', icon: IconBellRinging, component: Notifications },
  { link: '', label: 'Other Settings', icon: IconSettings, component: Settings }
];

type DashboardPageProps = {
onLogout: () => void;
};

function DashboardPage({onLogout}: DashboardPageProps) {
  const [page, setPage] = useState<React.ComponentType>(() => Database)
  const [active, setActive] = useState('Database');
  
  
  const navigate = useNavigate();

  const links = data.map((item) => (
    <a
      className={classes.link}
      data-active={item.label === active || undefined}
      href={item.link}
      key={item.label}
      onClick={(event) => {
        event.preventDefault();
        setActive(item.label);
        setPage(() => item.component);
      }}
    >
      <item.icon className={classes.linkIcon} stroke={1.5} />
      <span>{item.label}</span>
    </a>
  ));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onLogout();
    navigate("/Login");
  };

  const PageComponent = page;
  return (
    <div className={classes.container}>
      <nav className={classes.navbar}>
      <div className={classes.navbarMain}>
        <Group className={classes.header}>
          <span  className={classes.version}>
            My User App
          </span>
        </Group>
        {links}
      </div>

      <div className={classes.footer}>
        <a href="#" className={classes.link} onClick={(event) => event.preventDefault()}>
          <IconSwitchHorizontal className={classes.linkIcon} stroke={1.5} />
          <span>Change account</span>
        </a>

        <a href="#" className={classes.link} onClick={handleSubmit}>
          <IconLogout className={classes.linkIcon} stroke={1.5} />
          <span>Logout</span>
        </a>
      </div>
    </nav>
    <div className={classes.content}>
      <PageComponent/>
    </div>
    </div>
    
  );
}

export default DashboardPage