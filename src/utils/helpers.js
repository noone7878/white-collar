import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import mockData from '../data/mock.json';

dayjs.extend(relativeTime);

export const formatTime = (timestamp) => {
  return dayjs(timestamp).format('h:mm A');
};

export const formatDate = (timestamp) => {
  return dayjs(timestamp).format('MMM D, YYYY');
};

export const formatRelativeTime = (timestamp) => {
  return dayjs(timestamp).fromNow();
};

export const getTodayString = () => {
  return dayjs().format('dddd, MMMM D, YYYY');
};

export const getMockData = () => {
  return mockData;
};

export const isToday = (timestamp) => {
  return dayjs(timestamp).isSame(dayjs(), 'day');
};

export const sortByTime = (events) => {
  return events.sort((a, b) => dayjs(a.time).isAfter(dayjs(b.time)) ? 1 : -1);
};
