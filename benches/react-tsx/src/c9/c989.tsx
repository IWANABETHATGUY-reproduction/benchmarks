import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2968 } from '../c29/c2968';
import { Component2969 } from '../c29/c2969';
import { Component2970 } from '../c29/c2970';

interface Item989<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode989 { Compact, Expanded, Hidden }

export interface Component989Props extends BaseProps {
  label?: string;
  initialMode?: Mode989;
  children?: ReactNode;
}

function computeItems989(seed: number, size: number): Item989[] {
  const items: Item989[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 754) % 997 });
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

export function Component989({ id, depth, className, onSelect, label = 'Component 989', initialMode = Mode989.Compact }: Component989Props) {
  const [mode, setMode] = useState<Mode989>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems989(754, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode989.Compact ? Mode989.Expanded : Mode989.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode989.Hidden) return null;

  return (
    <section className={classNames('component-989', className, mode === Mode989.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode989.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2968 id={id + '-2968'} depth={depth + 1} onSelect={onSelect} />
        <Component2969 id={id + '-2969'} depth={depth + 1} onSelect={onSelect} />
        <Component2970 id={id + '-2970'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
