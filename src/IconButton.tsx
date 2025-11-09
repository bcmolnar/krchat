
import './IconButton.less';

export type IconButtonProps = {
    icon: string
    text: string;
    onClick: ( value: string ) => void;
}

export function IconButton({icon, text, onClick}:IconButtonProps)
{
  return (
    <button type="button" className="icon-button" onClick={ () => onClick(undefined)}>
      <span class="material-symbols-outlined">{icon}</span>
      <span>{text}</span>
    </button>
  );
}