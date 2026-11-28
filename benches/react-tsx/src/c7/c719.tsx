import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2158 } from '../c21/c2158';
import { Component2159 } from '../c21/c2159';
import { Component2160 } from '../c21/c2160';

interface Item719<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode719 { Compact, Expanded, Hidden }

export interface Component719Props extends BaseProps {
  label?: string;
  initialMode?: Mode719;
  children?: ReactNode;
}

function computeItems719(seed: number, size: number): Item719[] {
  const items: Item719[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 681) % 997 });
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

export function Component719({ id, depth, className, onSelect, label = 'Component 719', initialMode = Mode719.Compact }: Component719Props) {
  const [mode, setMode] = useState<Mode719>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems719(681, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode719.Compact ? Mode719.Expanded : Mode719.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode719.Hidden) return null;

  return (
    <section className={classNames('component-719', className, mode === Mode719.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode719.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2158 id={id + '-2158'} depth={depth + 1} onSelect={onSelect} />
        <Component2159 id={id + '-2159'} depth={depth + 1} onSelect={onSelect} />
        <Component2160 id={id + '-2160'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
