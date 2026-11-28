import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2041 } from '../c20/c2041';
import { Component2042 } from '../c20/c2042';
import { Component2043 } from '../c20/c2043';

interface Item680<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode680 { Compact, Expanded, Hidden }

export interface Component680Props extends BaseProps {
  label?: string;
  initialMode?: Mode680;
  children?: ReactNode;
}

function computeItems680(seed: number, size: number): Item680[] {
  const items: Item680[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 384) % 997 });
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

export function Component680({ id, depth, className, onSelect, label = 'Component 680', initialMode = Mode680.Compact }: Component680Props) {
  const [mode, setMode] = useState<Mode680>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems680(384, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode680.Compact ? Mode680.Expanded : Mode680.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode680.Hidden) return null;

  return (
    <section className={classNames('component-680', className, mode === Mode680.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode680.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2041 id={id + '-2041'} depth={depth + 1} onSelect={onSelect} />
        <Component2042 id={id + '-2042'} depth={depth + 1} onSelect={onSelect} />
        <Component2043 id={id + '-2043'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
