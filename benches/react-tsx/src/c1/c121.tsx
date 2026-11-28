import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component364 } from '../c3/c364';
import { Component365 } from '../c3/c365';
import { Component366 } from '../c3/c366';

interface Item121<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode121 { Compact, Expanded, Hidden }

export interface Component121Props extends BaseProps {
  label?: string;
  initialMode?: Mode121;
  children?: ReactNode;
}

function computeItems121(seed: number, size: number): Item121[] {
  const items: Item121[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 791) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component121({ id, depth, className, onSelect, label = 'Component 121', initialMode = Mode121.Compact }: Component121Props) {
  const [mode, setMode] = useState<Mode121>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems121(791, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode121.Compact ? Mode121.Expanded : Mode121.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode121.Hidden) return null;

  return (
    <section className={classNames('component-121', className, mode === Mode121.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode121.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component364 id={id + '-364'} depth={depth + 1} onSelect={onSelect} />
        <Component365 id={id + '-365'} depth={depth + 1} onSelect={onSelect} />
        <Component366 id={id + '-366'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
