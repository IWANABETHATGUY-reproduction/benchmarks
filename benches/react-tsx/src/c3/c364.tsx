import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1093 } from '../c10/c1093';
import { Component1094 } from '../c10/c1094';
import { Component1095 } from '../c10/c1095';

interface Item364<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode364 { Compact, Expanded, Hidden }

export interface Component364Props extends BaseProps {
  label?: string;
  initialMode?: Mode364;
  children?: ReactNode;
}

function computeItems364(seed: number, size: number): Item364[] {
  const items: Item364[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 651) % 997 });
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

export function Component364({ id, depth, className, onSelect, label = 'Component 364', initialMode = Mode364.Compact }: Component364Props) {
  const [mode, setMode] = useState<Mode364>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems364(651, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode364.Compact ? Mode364.Expanded : Mode364.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode364.Hidden) return null;

  return (
    <section className={classNames('component-364', className, mode === Mode364.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode364.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1093 id={id + '-1093'} depth={depth + 1} onSelect={onSelect} />
        <Component1094 id={id + '-1094'} depth={depth + 1} onSelect={onSelect} />
        <Component1095 id={id + '-1095'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
