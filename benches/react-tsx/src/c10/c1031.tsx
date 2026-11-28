import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3094 } from '../c30/c3094';
import { Component3095 } from '../c30/c3095';
import { Component3096 } from '../c30/c3096';

interface Item1031<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1031 { Compact, Expanded, Hidden }

export interface Component1031Props extends BaseProps {
  label?: string;
  initialMode?: Mode1031;
  children?: ReactNode;
}

function computeItems1031(seed: number, size: number): Item1031[] {
  const items: Item1031[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 119) % 997 });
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

export function Component1031({ id, depth, className, onSelect, label = 'Component 1031', initialMode = Mode1031.Compact }: Component1031Props) {
  const [mode, setMode] = useState<Mode1031>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1031(119, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1031.Compact ? Mode1031.Expanded : Mode1031.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1031.Hidden) return null;

  return (
    <section className={classNames('component-1031', className, mode === Mode1031.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1031.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3094 id={id + '-3094'} depth={depth + 1} onSelect={onSelect} />
        <Component3095 id={id + '-3095'} depth={depth + 1} onSelect={onSelect} />
        <Component3096 id={id + '-3096'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
