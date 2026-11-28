import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component442 } from '../c4/c442';
import { Component443 } from '../c4/c443';
import { Component444 } from '../c4/c444';

interface Item147<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode147 { Compact, Expanded, Hidden }

export interface Component147Props extends BaseProps {
  label?: string;
  initialMode?: Mode147;
  children?: ReactNode;
}

function computeItems147(seed: number, size: number): Item147[] {
  const items: Item147[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 243) % 997 });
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

export function Component147({ id, depth, className, onSelect, label = 'Component 147', initialMode = Mode147.Compact }: Component147Props) {
  const [mode, setMode] = useState<Mode147>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems147(243, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode147.Compact ? Mode147.Expanded : Mode147.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode147.Hidden) return null;

  return (
    <section className={classNames('component-147', className, mode === Mode147.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode147.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component442 id={id + '-442'} depth={depth + 1} onSelect={onSelect} />
        <Component443 id={id + '-443'} depth={depth + 1} onSelect={onSelect} />
        <Component444 id={id + '-444'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
