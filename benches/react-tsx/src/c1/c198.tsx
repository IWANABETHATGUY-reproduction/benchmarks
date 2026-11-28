import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component595 } from '../c5/c595';
import { Component596 } from '../c5/c596';
import { Component597 } from '../c5/c597';

interface Item198<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode198 { Compact, Expanded, Hidden }

export interface Component198Props extends BaseProps {
  label?: string;
  initialMode?: Mode198;
  children?: ReactNode;
}

function computeItems198(seed: number, size: number): Item198[] {
  const items: Item198[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 977) % 997 });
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

export function Component198({ id, depth, className, onSelect, label = 'Component 198', initialMode = Mode198.Compact }: Component198Props) {
  const [mode, setMode] = useState<Mode198>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems198(977, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode198.Compact ? Mode198.Expanded : Mode198.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode198.Hidden) return null;

  return (
    <section className={classNames('component-198', className, mode === Mode198.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode198.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component595 id={id + '-595'} depth={depth + 1} onSelect={onSelect} />
        <Component596 id={id + '-596'} depth={depth + 1} onSelect={onSelect} />
        <Component597 id={id + '-597'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
