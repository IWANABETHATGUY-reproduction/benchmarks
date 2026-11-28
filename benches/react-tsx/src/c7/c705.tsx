import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2116 } from '../c21/c2116';
import { Component2117 } from '../c21/c2117';
import { Component2118 } from '../c21/c2118';

interface Item705<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode705 { Compact, Expanded, Hidden }

export interface Component705Props extends BaseProps {
  label?: string;
  initialMode?: Mode705;
  children?: ReactNode;
}

function computeItems705(seed: number, size: number): Item705[] {
  const items: Item705[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 234) % 997 });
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

export function Component705({ id, depth, className, onSelect, label = 'Component 705', initialMode = Mode705.Compact }: Component705Props) {
  const [mode, setMode] = useState<Mode705>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems705(234, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode705.Compact ? Mode705.Expanded : Mode705.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode705.Hidden) return null;

  return (
    <section className={classNames('component-705', className, mode === Mode705.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode705.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2116 id={id + '-2116'} depth={depth + 1} onSelect={onSelect} />
        <Component2117 id={id + '-2117'} depth={depth + 1} onSelect={onSelect} />
        <Component2118 id={id + '-2118'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
