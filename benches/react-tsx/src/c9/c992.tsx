import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2977 } from '../c29/c2977';
import { Component2978 } from '../c29/c2978';
import { Component2979 } from '../c29/c2979';

interface Item992<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode992 { Compact, Expanded, Hidden }

export interface Component992Props extends BaseProps {
  label?: string;
  initialMode?: Mode992;
  children?: ReactNode;
}

function computeItems992(seed: number, size: number): Item992[] {
  const items: Item992[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 120) % 997 });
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

export function Component992({ id, depth, className, onSelect, label = 'Component 992', initialMode = Mode992.Compact }: Component992Props) {
  const [mode, setMode] = useState<Mode992>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems992(120, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode992.Compact ? Mode992.Expanded : Mode992.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode992.Hidden) return null;

  return (
    <section className={classNames('component-992', className, mode === Mode992.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode992.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2977 id={id + '-2977'} depth={depth + 1} onSelect={onSelect} />
        <Component2978 id={id + '-2978'} depth={depth + 1} onSelect={onSelect} />
        <Component2979 id={id + '-2979'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
