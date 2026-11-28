import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1126 } from '../c11/c1126';
import { Component1127 } from '../c11/c1127';
import { Component1128 } from '../c11/c1128';

interface Item375<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode375 { Compact, Expanded, Hidden }

export interface Component375Props extends BaseProps {
  label?: string;
  initialMode?: Mode375;
  children?: ReactNode;
}

function computeItems375(seed: number, size: number): Item375[] {
  const items: Item375[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 226) % 997 });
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

export function Component375({ id, depth, className, onSelect, label = 'Component 375', initialMode = Mode375.Compact }: Component375Props) {
  const [mode, setMode] = useState<Mode375>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems375(226, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode375.Compact ? Mode375.Expanded : Mode375.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode375.Hidden) return null;

  return (
    <section className={classNames('component-375', className, mode === Mode375.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode375.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1126 id={id + '-1126'} depth={depth + 1} onSelect={onSelect} />
        <Component1127 id={id + '-1127'} depth={depth + 1} onSelect={onSelect} />
        <Component1128 id={id + '-1128'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
