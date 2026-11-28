import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component484 } from '../c4/c484';
import { Component485 } from '../c4/c485';
import { Component486 } from '../c4/c486';

interface Item161<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode161 { Compact, Expanded, Hidden }

export interface Component161Props extends BaseProps {
  label?: string;
  initialMode?: Mode161;
  children?: ReactNode;
}

function computeItems161(seed: number, size: number): Item161[] {
  const items: Item161[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 208) % 997 });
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

export function Component161({ id, depth, className, onSelect, label = 'Component 161', initialMode = Mode161.Compact }: Component161Props) {
  const [mode, setMode] = useState<Mode161>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems161(208, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode161.Compact ? Mode161.Expanded : Mode161.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode161.Hidden) return null;

  return (
    <section className={classNames('component-161', className, mode === Mode161.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode161.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component484 id={id + '-484'} depth={depth + 1} onSelect={onSelect} />
        <Component485 id={id + '-485'} depth={depth + 1} onSelect={onSelect} />
        <Component486 id={id + '-486'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
