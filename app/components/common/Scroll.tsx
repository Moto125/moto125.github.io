import { MdKeyboardDoubleArrowDown } from 'react-icons/md';

export default function Scroll() {
  return (
    <div className="flex items-center justify-center w-full h-12 my-12">
      <MdKeyboardDoubleArrowDown style={{ color: 'var(--color-main)', fontSize: 40 }} />
    </div>
  );
}
