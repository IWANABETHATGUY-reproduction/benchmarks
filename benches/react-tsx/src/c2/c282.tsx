import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component847 } from '../c8/c847';
import { Component848 } from '../c8/c848';
import { Component849 } from '../c8/c849';

interface Item282<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode282 { Compact, Expanded, Hidden }

export interface Component282Props extends BaseProps {
  label?: string;
  initialMode?: Mode282;
  children?: ReactNode;
}

function computeItems282(seed: number, size: number): Item282[] {
  const items: Item282[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 630) % 997 });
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

export function Component282({ id, depth, className, onSelect, label = 'Component 282', initialMode = Mode282.Compact }: Component282Props) {
  const [mode, setMode] = useState<Mode282>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems282(630, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode282.Compact ? Mode282.Expanded : Mode282.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode282.Hidden) return null;

  return (
    <section className={classNames('component-282', className, mode === Mode282.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode282.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component847 id={id + '-847'} depth={depth + 1} onSelect={onSelect} />
        <Component848 id={id + '-848'} depth={depth + 1} onSelect={onSelect} />
        <Component849 id={id + '-849'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
