import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component826 } from '../c8/c826';
import { Component827 } from '../c8/c827';
import { Component828 } from '../c8/c828';

interface Item275<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode275 { Compact, Expanded, Hidden }

export interface Component275Props extends BaseProps {
  label?: string;
  initialMode?: Mode275;
  children?: ReactNode;
}

function computeItems275(seed: number, size: number): Item275[] {
  const items: Item275[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 153) % 997 });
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

export function Component275({ id, depth, className, onSelect, label = 'Component 275', initialMode = Mode275.Compact }: Component275Props) {
  const [mode, setMode] = useState<Mode275>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems275(153, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode275.Compact ? Mode275.Expanded : Mode275.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode275.Hidden) return null;

  return (
    <section className={classNames('component-275', className, mode === Mode275.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode275.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component826 id={id + '-826'} depth={depth + 1} onSelect={onSelect} />
        <Component827 id={id + '-827'} depth={depth + 1} onSelect={onSelect} />
        <Component828 id={id + '-828'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
