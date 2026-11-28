import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2557 } from '../c25/c2557';
import { Component2558 } from '../c25/c2558';
import { Component2559 } from '../c25/c2559';

interface Item852<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode852 { Compact, Expanded, Hidden }

export interface Component852Props extends BaseProps {
  label?: string;
  initialMode?: Mode852;
  children?: ReactNode;
}

function computeItems852(seed: number, size: number): Item852[] {
  const items: Item852[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 290) % 997 });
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

export function Component852({ id, depth, className, onSelect, label = 'Component 852', initialMode = Mode852.Compact }: Component852Props) {
  const [mode, setMode] = useState<Mode852>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems852(290, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode852.Compact ? Mode852.Expanded : Mode852.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode852.Hidden) return null;

  return (
    <section className={classNames('component-852', className, mode === Mode852.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode852.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2557 id={id + '-2557'} depth={depth + 1} onSelect={onSelect} />
        <Component2558 id={id + '-2558'} depth={depth + 1} onSelect={onSelect} />
        <Component2559 id={id + '-2559'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
