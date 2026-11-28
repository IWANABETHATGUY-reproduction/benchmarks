import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1729 } from '../c17/c1729';
import { Component1730 } from '../c17/c1730';
import { Component1731 } from '../c17/c1731';

interface Item576<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode576 { Compact, Expanded, Hidden }

export interface Component576Props extends BaseProps {
  label?: string;
  initialMode?: Mode576;
  children?: ReactNode;
}

function computeItems576(seed: number, size: number): Item576[] {
  const items: Item576[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 661) % 997 });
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

export function Component576({ id, depth, className, onSelect, label = 'Component 576', initialMode = Mode576.Compact }: Component576Props) {
  const [mode, setMode] = useState<Mode576>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems576(661, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode576.Compact ? Mode576.Expanded : Mode576.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode576.Hidden) return null;

  return (
    <section className={classNames('component-576', className, mode === Mode576.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode576.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1729 id={id + '-1729'} depth={depth + 1} onSelect={onSelect} />
        <Component1730 id={id + '-1730'} depth={depth + 1} onSelect={onSelect} />
        <Component1731 id={id + '-1731'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
